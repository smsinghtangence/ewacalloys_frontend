import { SITE_URL } from "@/lib/seo";

// /robots.txt: crawl everything except the internal API routes and pages that are not meant for search.
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/search", "/thank-you"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
