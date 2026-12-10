import { fetchStrapi } from "@/lib/catalog";

// Shared SEO rules for every page. See docs/SEO.md.
//
// Order of priority for each tag:
//   1. the page's entry in Strapi → Page SEO (matched by `path`), or the page's own MetaSection
//      (blogs, contact, privacy policy)
//   2. the fallback written in the page file
//   3. the site defaults in src/app/layout.jsx

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ewacalloys.com";
export const SITE_NAME = "EWAC Alloys";
export const DEFAULT_OG_IMAGE = "/assets/images/about/about-banner.jpg";

/**
 * Turns a Strapi MetaSection (+ optional share image) into a Next.js metadata object.
 *
 * - `meta`: { MetaTitle, MetaDescription, MetaKeyword, MetaRobots } from Strapi, or null
 * - `fallback`: { title, description, robots, image } written in the page file
 * - `path`: the page URL (e.g. "/about-us/export"), used for the canonical link and og:url
 *
 * A MetaTitle from Strapi is used exactly as typed (editors write the full title); a fallback title gets
 * " | EWAC" added by the template in layout.jsx.
 */
export function toMetadata({ meta, image, fallback = {}, path }) {
  const title = meta?.MetaTitle ? { absolute: meta.MetaTitle } : fallback.title;
  const description = meta?.MetaDescription || fallback.description;
  const robots = meta?.MetaRobots || fallback.robots;
  const ogImage = image || fallback.image || DEFAULT_OG_IMAGE;
  // Share previews show the title without the template, so use the plain text.
  const ogTitle = meta?.MetaTitle || fallback.title;

  return {
    ...(title && { title }),
    ...(description && { description }),
    ...(meta?.MetaKeyword && { keywords: meta.MetaKeyword }),
    ...(robots && { robots }),
    ...(path && { alternates: { canonical: path } }),
    // openGraph is replaced as a whole (not merged) with the layout's, so the site-wide fields are repeated here.
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      ...(ogTitle && { title: ogTitle }),
      ...(description && { description }),
      ...(path && { url: path }),
      images: [ogImage],
    },
  };
}

// Strapi media URLs can be absolute (http://<strapi>/uploads/…); keep only the path so the image is
// served from our own domain through the /uploads rewrite in next.config.mjs.
function mediaPath(media) {
  return media?.url ? media.url.replace(/^https?:\/\/[^/]+(?=\/uploads\/)/, "") : null;
}

/**
 * Meta tags for a page, editable in Strapi → Page SEO.
 * Usage in a page file:
 *   export const generateMetadata = () => getPageMeta("/about-us/export", { title: "Exports", description: "…" });
 * When there is no Strapi entry for the path (or Strapi is down), the fallback is used.
 */
export async function getPageMeta(path, fallback) {
  const [entry] = await fetchStrapi(`/api/page-seos?filters[path][$eq]=${encodeURIComponent(path)}&populate=*`);
  return toMetadata({ meta: entry?.MetaSection, image: mediaPath(entry?.OgImage), fallback, path });
}

// Paths to look up for a page's banner, most specific first: the page itself, then "*" for each trailing
// URL part, e.g. /products/a/b -> /products/a/b, /products/a/*, /products/*/*.
function bannerPaths(path) {
  const parts = path.split("/").filter(Boolean);
  const paths = [path];
  for (let keep = parts.length - 1; keep >= 1; keep -= 1) {
    paths.push(`/${[...parts.slice(0, keep), ...Array(parts.length - keep).fill("*")].join("/")}`);
  }
  return paths;
}

/**
 * Top banner of a page from Strapi → Page SEO → "Banner (desktop)" / "Banner (mobile)".
 * Returns { src, mobileSrc, alt } or null when no entry for the path has a banner (the page then
 * shows the banner written in its file). The mobile banner falls back to the desktop one.
 */
export async function getPageBanner(path) {
  if (!path) return null;
  const paths = bannerPaths(path);
  const query = paths.map((item, index) => `filters[path][$in][${index}]=${encodeURIComponent(item)}`).join("&");
  const entries = await fetchStrapi(`/api/page-seos?${query}&populate[0]=Banner&populate[1]=BannerMobile`);
  for (const item of paths) {
    const entry = entries.find((candidate) => candidate.path === item);
    const src = mediaPath(entry?.Banner);
    const mobileSrc = mediaPath(entry?.BannerMobile);
    if (src || mobileSrc) {
      return { src: src || mobileSrc, mobileSrc: mobileSrc || src, alt: entry.Banner?.alternativeText || "" };
    }
  }
  return null;
}
