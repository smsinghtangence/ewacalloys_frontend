import { SITE_URL } from "@/lib/seo";
import { fetchStrapi, getProductCategories, getProducts } from "@/lib/catalog";
import { INDUSTRY_DETAILS } from "@/components/industries/industryDetails";

// /sitemap.xml: every public page, with products, categories and blogs read from Strapi.
// News and Case Studies are left out while they are placeholder posts (src/components/insights/dummyPosts.js).
// Rebuilt at most once an hour.
export const revalidate = 3600;

const STATIC_PAGES = [
  ["/", 1, "weekly"],
  ["/products", 0.9, "weekly"],
  ["/about-us", 0.7, "monthly"],
  ["/about-us/company-info", 0.5, "monthly"],
  ["/about-us/committee", 0.4, "monthly"],
  ["/about-us/facilities", 0.5, "monthly"],
  ["/about-us/ewac-rd-centre", 0.5, "monthly"],
  ["/about-us/export", 0.5, "monthly"],
  ["/about-us/trainings", 0.5, "monthly"],
  ["/our_services/turnkey-solution", 0.7, "monthly"],
  ["/our_services/railways", 0.7, "monthly"],
  ["/our_services/ewac-reclamation-facility-erf", 0.7, "monthly"],
  ["/insights", 0.6, "weekly"],
  ["/blogs", 0.6, "weekly"],
  ["/careers", 0.5, "monthly"],
  ["/life-at-ewac", 0.4, "monthly"],
  ["/gallery", 0.4, "monthly"],
  ["/investor-relations", 0.5, "monthly"],
  ["/safety-and-environment", 0.4, "yearly"],
  ["/policies", 0.4, "yearly"],
  ["/contact-us", 0.7, "yearly"],
  ["/privacy-policy", 0.2, "yearly"],
  ["/terms-conditions", 0.2, "yearly"],
];

const url = (path) => `${SITE_URL}${path === "/" ? "" : path}`;

async function getBlogSlugs() {
  const slugs = [];
  for (let page = 1; page <= 20; page += 1) {
    const data = await fetchStrapi(
      `/api/blogs?filters[slug][$notNull]=true&fields[0]=slug&fields[1]=updatedAt&pagination[page]=${page}&pagination[pageSize]=100`
    );
    slugs.push(...data.map((blog) => ({ slug: blog.slug, updatedAt: blog.updatedAt })));
    if (data.length < 100) break;
  }
  return slugs;
}

export default async function sitemap() {
  const [categories, products, blogs] = await Promise.all([getProductCategories(), getProducts(), getBlogSlugs()]);

  const entries = [
    ...STATIC_PAGES.map(([path, priority, changeFrequency]) => ({ url: url(path), changeFrequency, priority })),
    ...categories.map((category) => ({ url: url(`/products/${category.slug}`), changeFrequency: "weekly", priority: 0.8 })),
    ...products
      .filter((product) => product.category && product.slug)
      .map((product) => ({ url: url(`/products/${product.category}/${product.slug}`), changeFrequency: "monthly", priority: 0.8 })),
    ...INDUSTRY_DETAILS.map((industry) => ({ url: url(`/our_industries/${industry.slug}`), changeFrequency: "monthly", priority: 0.6 })),
    ...blogs.map((blog) => ({
      url: url(`/blogs/${blog.slug}`),
      ...(blog.updatedAt && { lastModified: new Date(blog.updatedAt) }),
      changeFrequency: "monthly",
      priority: 0.5,
    })),
  ];

  // one entry per URL
  return [...new Map(entries.map((entry) => [entry.url, entry])).values()];
}
