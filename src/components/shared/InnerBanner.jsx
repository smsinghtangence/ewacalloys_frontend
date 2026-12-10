import { getPageBanner } from "@/lib/seo";

// heading: the page's H1 for pages whose visible title is part of the banner image
// (visually hidden, read by search engines and screen readers). Leave it out when the page has its own <h1>.
// path: the page URL. A banner set in Strapi → Page SEO for that path (or a * path such as /products/*/*)
// replaces src / mobileSrc; without one the images passed here are shown.
export default async function InnerBanner({ src, mobileSrc, alt, className = "", heading, path, children }) {
  const banner = await getPageBanner(path);
  const desktop = banner?.src || src;
  const mobile = banner ? banner.mobileSrc : mobileSrc;
  return (
    <section className={`inner-banner ${className}`.trim()}>
      {heading && <h1 className="sr-only">{heading}</h1>}
      <picture>
        <source media="(max-width: 767px)" srcSet={mobile} />
        <img src={desktop} alt={banner?.alt || alt} fetchPriority="high" />
      </picture>
      {children}
    </section>
  );
}
