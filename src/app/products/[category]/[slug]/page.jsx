import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getPageMeta, toMetadata } from "@/lib/seo";
import { fetchStrapiRequired, PRODUCT_PLACEHOLDER } from "@/lib/catalog";
import InnerBanner from "@/components/shared/InnerBanner";
import Breadcrumb from "@/components/shared/Breadcrumb";
import GearBackdrop from "@/components/shared/GearBackdrop";
import ConsultCta from "@/components/shared/ConsultCta";
import { ProductGallery, ProductTabs } from "@/components/products/ProductDetailView";
import CareKitDetail from "@/components/products/CareKitDetail";
import { CUSTOM_PRODUCT_PAGES } from "@/components/products/careKit";

export const revalidate = 60;

// Strapi media URLs can be absolute (http://<strapi>/uploads/…); keep only the path so images load through
// the /uploads rewrite in next.config.mjs.
const mediaUrl = (media) => (media?.url ? media.url.replace(/^https?:\/\/[^/]+(?=\/uploads\/)/, "") : null);
const texts = (items) => (items ?? []).map((item) => item.Text).filter(Boolean);
const cells = (line) => line.split("|").map((cell) => cell.trim());

// TableData is stored as text: one row per line, cells separated by "|", first line is the header.
// A first line of "-" means the table has no header row: each row is "label | value" (the PDF's small boxes).
function parseTable(text) {
  const [head, ...rows] = (text || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (!head) return null;
  if (head === "-") return rows.length ? { head: null, rows: rows.map(cells) } : null;
  return { head: cells(head), rows: rows.map(cells) };
}

// ContentSection blocks are shown where they sit in the PDF: the description first, closing notes last,
// everything else (procedure, torch flame, coverage ...) after the tabs.
const LEADING_SECTIONS = new Set(["description"]);
const CLOSING_SECTIONS = new Set(["industries catered to", "industry cater to", "note"]);
const paragraphs = (content) => (content || "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);

// Content section lines -> blocks: "• " lines become one bullet list, other lines are paragraphs.
function textBlocks(lines) {
  const blocks = [];
  for (const line of lines) {
    const bullet = /^•\s*/.test(line);
    const text = line.replace(/^•\s*/, "");
    const last = blocks[blocks.length - 1];
    if (bullet && last?.type === "list") last.items.push(text);
    else blocks.push(bullet ? { type: "list", items: [text] } : { type: "paragraph", text });
  }
  return blocks;
}

// Typical Application text -> blocks. One line is a paragraph. Several lines are list items, grouped into one list,
// except a line ending in ":" (an intro such as "For wear protective coating on:"), which stays a paragraph.
// A "•" typed at the start of a line is dropped: the list draws its own bullet.
function applicationBlocks(text) {
  const lines = paragraphs(text).map((line) => line.replace(/^[•▪·]\s*/, "")).filter(Boolean);
  if (lines.length <= 1) return lines.map((line) => ({ type: "paragraph", text: line }));
  const blocks = [];
  for (const line of lines) {
    const last = blocks[blocks.length - 1];
    if (line.endsWith(":")) blocks.push({ type: "paragraph", text: line });
    else if (last?.type === "list") last.items.push(line);
    else blocks.push({ type: "list", items: [line] });
  }
  return blocks;
}

async function getProduct(slug) {
  const { data } = await fetchStrapiRequired(
    `/api/products?filters[slug][$eq]=${encodeURIComponent(slug)}&populate=*`
  );
  const [product] = data;
  if (!product) return null;

  const photos = [...(product.Gallery ?? []).map(mediaUrl), mediaUrl(product.Image)].filter(Boolean);
  const applicationImage = mediaUrl(product.ApplicationImage);
  // Without a product photo, the application photo goes in the slider (and is not repeated on the right).
  // With neither, the slider shows the placeholder.
  const images = photos.length ? photos : [applicationImage].filter(Boolean);
  return {
    slug: product.slug,
    category: product.mainCategory?.slug || "",
    categoryName: product.mainCategory?.Name || "",
    subCategory: product.subCategory?.Name || "",
    productCategory: product.category?.Name || "",
    type: product.ProductType || "",
    process: product.Process || "",
    brand: product.Brand || "",
    name: product.Name,
    subtitle: product.Subtitle || "",
    bestSeller: Boolean(product.BestSeller),
    images: [...new Set(images)],
    // On the right only when the slider holds product photos; otherwise it is already in the slider.
    applicationImage: photos.length ? applicationImage : null,
    wheel: mediaUrl(product.WheelImage),
    // Product datasheet (Strapi "Pdf" field), opened by the Download PDF button.
    pdf: mediaUrl(product.Pdf),
    application: product.Application || "",
    applicationBlocks: applicationBlocks(product.Application),
    // Two tabs: TabText1/TabText2 = tab headings, TabContent1/TabContent2 = their list items.
    features: texts(product.TabContent1),
    recommendations: texts(product.TabContent2),
    tab1Title: product.TabText1?.trim() || "Outstanding Features",
    tab2Title: product.TabText2?.trim() || "Recommendations",
    hardness: texts(product.Hardness),
    // Up to two tables: TableText/TableText2 = heading (blank = no heading, as in the PDF), TableData/TableData2 = rows.
    // A table whose data is empty is skipped.
    tables: [
      { title: product.TableText?.trim() || "", data: parseTable(product.TableData) },
      { title: product.TableText2?.trim() || "", data: parseTable(product.TableData2) },
    ].filter((table) => table.data),
    // Extra heading + text blocks (Description, Torch Flame, Coverage, Note ...).
    // Procedure / process blocks (Welding Procedure, Spray Process ...) stay in Strapi but are not shown on the page.
    sections: (product.ContentSection ?? [])
      .map((section) => ({ heading: section.Heading?.trim() || "", paragraphs: paragraphs(section.Content) }))
      .filter((section) => section.heading && section.paragraphs.length && !/procedure|process/i.test(section.heading)),
    meta: product.MetaSection?.[0] ?? null,
  };
}

// Meta description: the product's application text, or a sentence built from its name, type and category.
function describeProduct(product, category) {
  const plain = (product.application || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (plain.length >= 80) return plain.length > 158 ? `${plain.slice(0, 155).replace(/\s+\S*$/, "")}…` : plain;
  const range = category.replace(/-/g, " ").replace(/\band\b/g, "&");
  const type = product.subtitle ? ` (${product.subtitle})` : "";
  return `${product.name}${type} from EWAC Alloys' ${range} range. Contact our team for specifications, sizes and application advice.`;
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const custom = CUSTOM_PRODUCT_PAGES[slug];
  if (custom) {
    if (custom.category !== category) return {};
    return getPageMeta(`/products/${category}/${slug}`, {
      title: `${custom.name} | Products`,
      description: custom.metaDescription,
      image: custom.heroImage.src,
    });
  }
  const product = await getProduct(slug);
  if (!product || product.category !== category) return {};
  const description = describeProduct(product, category);
  const fallback = { title: `${product.name} | Products`, description };
  // The product's own MetaSection in Strapi wins; otherwise Page SEO / the fallback.
  if (product.meta) {
    return toMetadata({ meta: product.meta, image: product.images[0], fallback, path: `/products/${category}/${slug}` });
  }
  return getPageMeta(`/products/${category}/${slug}`, fallback);
}

export default async function ProductDetailPage({ params }) {
  const { category, slug } = await params;
  // A few products (e.g. the EWAC Care Kit) have a page with their own layout; every other product uses the one below.
  // A product opened under another category (e.g. /products/view/<slug> from the Strapi "Open" button)
  // is sent to its real URL.
  const custom = CUSTOM_PRODUCT_PAGES[slug];
  if (custom) {
    if (custom.category !== category) redirect(`/products/${custom.category}/${slug}`);
    return <CareKitDetail kit={custom} />;
  }
  const product = await getProduct(slug);
  if (!product || !product.category) notFound();
  if (product.category !== category) redirect(`/products/${product.category}/${slug}`);
  const hasNoDetails =
    !product.application && !product.features.length && !product.recommendations.length &&
    !product.hardness.length && !product.tables.length && !product.sections.length;
  const sectionGroup = (section) => {
    const heading = section.heading.toLowerCase();
    if (LEADING_SECTIONS.has(heading)) return "leading";
    if (CLOSING_SECTIONS.has(heading)) return "closing";
    return "middle";
  };
  const renderSections = (group) =>
    product.sections
      .filter((section) => sectionGroup(section) === group)
      .map((section, index) => (
        <div className="pd-section-block" key={`${group}-${index}`}>
          <h2 className="pd-heading">{section.heading}</h2>
          {/* Lines starting with "•" are bullet points (grouped into one list); other lines are paragraphs. */}
          <div className="pd-text">
            {textBlocks(section.paragraphs).map((block, blockIndex) =>
              block.type === "list" ? (
                <ul key={blockIndex}>
                  {block.items.map((item, itemIndex) => (
                    <li key={`${item}-${itemIndex}`}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p key={blockIndex} className={/^[a-z]\)\s/.test(block.text) ? "pd-text-item" : undefined}>{block.text}</p>
              )
            )}
          </div>
        </div>
      ));

  return (
    <>
      <InnerBanner
        path={`/products/${category}/${slug}`}
        src="/assets/images/product-detail/product-banner.webp"
        mobileSrc="/assets/images/product-detail/product-banner-mobile.webp"
        alt="Product Description"
        className="blog-page-banner"
      />

      <section className="blog-toolbar">
        <div className="container">
          <Breadcrumb
            current={product.name}
            trail={[
              { label: "Products", href: "/products" },
              ...(product.categoryName ? [{ label: product.categoryName, href: `/products/${product.category}` }] : []),
            ]}
          />
        </div>
      </section>

      <section className="pd-section">
        <GearBackdrop className="pd-gear" />
        <div className="container">
          <div className="pd-grid">
            <div className="pd-left">
              {/* No photos yet: a greyed demo slider with three placeholder slides keeps the layout. */}
              <ProductGallery
                images={product.images.length > 0 ? product.images : Array(3).fill(PRODUCT_PLACEHOLDER)}
                name={product.name}
                demo={product.images.length === 0}
              />

              {product.wheel && (
                <div className="pd-wheel">
                  <img src={product.wheel} alt="Wear resistance ratings" />
                </div>
              )}
            </div>

            <div className="pd-right">
              {product.bestSeller && <span className="pd-badge">Best Seller</span>}
              <h1 className="pd-title">{product.name}</h1>
              {product.subtitle && (
                <div className="pd-subtitle">
                  <p>{product.subtitle}</p>
                </div>
              )}

              {product.applicationImage && (
                <div className="pd-app-img">
                  <img src={product.applicationImage} alt={`${product.name} application`} />
                </div>
              )}

              {renderSections("leading")}

              {product.application && (
                <>
                  <h2 className="pd-heading">Typical Application</h2>
                  {/* As on the live site: one line = a paragraph; several lines = a bullet list, where a line ending
                      in ":" ("For wear protective coating on:") stays a paragraph above its list. */}
                  {product.applicationBlocks.length === 1 && product.applicationBlocks[0].type === "paragraph" ? (
                    <div className="pd-text">
                      <p>{product.applicationBlocks[0].text}</p>
                    </div>
                  ) : (
                    <div className="pd-list pd-app-list">
                      {product.applicationBlocks.map((block, index) =>
                        block.type === "list" ? (
                          <ul key={index}>
                            {block.items.map((item, itemIndex) => (
                              <li key={`${item}-${itemIndex}`}>{item}</li>
                            ))}
                          </ul>
                        ) : (
                          <p key={index}>{block.text}</p>
                        )
                      )}
                    </div>
                  )}
                </>
              )}

              {hasNoDetails && (
                <div className="pd-text">
                  <p>
                    Detailed specifications for this product will be added soon. For technical data, pricing or
                    a recommendation for your application, please <Link href="/contact-us">contact our team</Link>.
                  </p>
                </div>
              )}

              {(product.features.length > 0 || product.recommendations.length > 0) && (
                <ProductTabs
                  features={product.features}
                  recommendations={product.recommendations}
                  featuresTitle={product.tab1Title}
                  recommendationsTitle={product.tab2Title}
                />
              )}

              {renderSections("middle")}

              {(product.hardness.length > 0 || product.tables.length > 0) && (
              <div className="pd-tables">
                {product.hardness.length > 0 && (
                // Same blue label | white value box as Tensile Strength; several values share one label.
                <div className="pd-amperage">
                <div className="pd-amperage-scroll">
                <table className="pd-table pd-amperage-table pd-label-table">
                  <tbody>
                    {product.hardness.map((row, index) => (
                      <tr key={`${row}-${index}`}>
                        {index === 0 && (
                          <th scope="row" rowSpan={product.hardness.length}>Hardness</th>
                        )}
                        <td>{row}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
                </div>
                )}

                {product.tables.map((table, tableIndex) => (
                <div className="pd-amperage" key={tableIndex}>
                {table.title && <h3 className="pd-amperage-title">{table.title} :</h3>}
                <div className="pd-amperage-scroll">
                <table className={`pd-table pd-amperage-table${table.data.head ? "" : " pd-label-table"}`}>
                  {table.data.head && (
                  <thead>
                    <tr className="pd-amperage-cols">
                      {table.data.head.map((cell, index) => (
                        <th key={`${cell}-${index}`}>{cell}</th>
                      ))}
                    </tr>
                  </thead>
                  )}
                  <tbody>
                    {table.data.rows.map((row, index) => (
                      <tr key={`${row[0]}-${index}`}>
                        {row.map((cell, cellIndex) =>
                          // Header-less tables: the first cell is the row's label (blue box in the PDF).
                          !table.data.head && cellIndex === 0 ? (
                            <th scope="row" key={cellIndex}>{cell}</th>
                          ) : (
                            <td key={cellIndex}>{cell}</td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
                </div>
                </div>
                ))}
              </div>
              )}

              {renderSections("closing")}

              {product.pdf && (
                <a
                  className="pd-pdf-btn"
                  href={product.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Download ${product.name} PDF (opens in a new tab)`}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                    <path
                      fill="currentColor"
                      d="M12 3a1 1 0 0 1 1 1v9.59l3.3-3.3a1 1 0 1 1 1.4 1.42l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.42l3.3 3.3V4a1 1 0 0 1 1-1zM5 19a1 1 0 1 0 0 2h14a1 1 0 1 0 0-2H5z"
                    />
                  </svg>
                  Download PDF
                </a>
              )}

            </div>
          </div>
        </div>
      </section>

      <ConsultCta welderDecoration />
    </>
  );
}
