import { fileURLToPath } from "node:url";
import { legacyProductRedirects } from "./legacy-product-redirects.mjs";

// This app's own folder. Pinned because a parent folder has its own package-lock.json,
// which would otherwise make Next.js pick the parent as the workspace root.
const projectRoot = fileURLToPath(new URL(".", import.meta.url));

const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "http://127.0.0.1:1337";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Do not advertise the framework in an X-Powered-By header.
  poweredByHeader: false,
  outputFileTracingRoot: projectRoot,
  turbopack: { root: projectRoot },
  // The careers form sends a resume (up to 4 MB) to a Server Action; the default limit is 1 MB.
  experimental: {
    serverActions: { bodySizeLimit: "5mb" },
  },
  async redirects() {
    return [
      { source: "/about", destination: "/about-us", permanent: true },
      // Footer "Our Clients" (Strapi) points to /clients; the clients are a section on the home page.
      { source: "/clients", destination: "/#clients", permanent: false },
      // One URL per industry: the Strapi slug "oil-and-gas-refineries" goes to the page's canonical URL.
      { source: "/our_industries/oil-and-gas-refineries", destination: "/our_industries/oil-gas-refineries", permanent: true },
      // Old site's product URLs, one by one (see legacy-product-redirects.mjs).
      ...legacyProductRedirects.map((redirect) => ({ ...redirect, permanent: true })),
      // Any other old product URL (a product no longer on the site) goes to the products page, not a 404.
      { source: "/our_products", destination: "/products", permanent: true },
      { source: "/our_products/:slug*", destination: "/products", permanent: true },
    ];
  },
  // Strapi media is served through this app's own origin so HTTPS pages don't
  // request http:// images (blocked by browsers as mixed content).
  async rewrites() {
    return [
      {
        source: "/uploads/:path*",
        destination: `${strapiUrl}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;
