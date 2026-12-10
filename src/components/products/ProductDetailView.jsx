"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Lightbox } from "@/components/shared/PhotoGallery";

/** Product photo slider: arrows, swipe, autoplay and clickable thumbnails. Clicking the photo opens it full screen. */
export function ProductGallery({ images, name, demo = false }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [viewing, setViewing] = useState(false);
  const touchX = useRef(null);
  const total = images.length;
  const closeViewer = useCallback(() => setViewing(false), []);

  const go = (step) => setActive((current) => (current + step + total) % total);

  // Autoplay; restarts after any manual change and stops while hovered or for reduced motion.
  useEffect(() => {
    if (paused || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setActive((current) => (current + 1) % total), 3500);
    return () => window.clearTimeout(id);
  }, [active, paused, total]);

  return (
    <div className={`pd-gallery${demo ? " pd-gallery--demo" : ""}`}>
      <div
        className="pd-main-img"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(event) => (touchX.current = event.touches[0].clientX)}
        onTouchEnd={(event) => {
          if (touchX.current === null) return;
          const dx = event.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <div className="pd-track" style={{ transform: `translateX(-${active * 100}%)` }}>
          {images.map((src, index) => (
            <img key={`${src}-${index}`} src={src} alt={name} />
          ))}
        </div>
        {!demo && total > 0 && (
          <button type="button" className="pd-zoom" onClick={() => setViewing(true)} aria-label={`View ${name} photo full screen`}>
            <span className="pd-zoom-label">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                <path
                  fill="currentColor"
                  d="M10 3a7 7 0 0 1 5.6 11.2l4.6 4.6a1 1 0 0 1-1.4 1.4l-4.6-4.6A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a1 1 0 0 1 1 1v1h1a1 1 0 1 1 0 2h-1v1a1 1 0 1 1-2 0v-1H8a1 1 0 1 1 0-2h1V8a1 1 0 0 1 1-1z"
                />
              </svg>
              Click to full view
            </span>
          </button>
        )}
      </div>

      {viewing && <Lightbox images={images} alt={name} startIndex={active} onClose={closeViewer} />}

      {total > 1 && (
        <div className="pd-thumbs">
          {images.map((src, index) => (
            <button
              type="button"
              key={`${src}-${index}`}
              className={`pd-thumb${index === active ? " is-active" : ""}`}
              aria-label={`Show photo ${index + 1}`}
              onClick={() => setActive(index)}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/** "Outstanding Features" / "Recommendations" tabs. */
export function ProductTabs({
  features,
  recommendations,
  featuresTitle = "Outstanding Features",
  recommendationsTitle = "Recommendations",
}) {
  // A tab with no items is not shown; the first tab that has items opens by default.
  const tabs = [
    { key: "features", title: featuresTitle, items: features },
    { key: "recommendations", title: recommendationsTitle, items: recommendations },
  ].filter((item) => item.items?.length);
  const [tab, setTab] = useState(tabs[0]?.key);
  const list = (tabs.find((item) => item.key === tab) ?? tabs[0])?.items ?? [];
  // Items starting with "•" are bullet points (as in the catalogue); other items are paragraphs.
  // Consecutive bullets are grouped into one list.
  const blocks = [];
  for (const item of list) {
    const bullet = /^\s*•/.test(item);
    const text = item.replace(/^\s*•\s*/, "");
    const last = blocks[blocks.length - 1];
    if (bullet && last?.type === "list") last.items.push(text);
    else blocks.push(bullet ? { type: "list", items: [text] } : { type: "paragraph", text });
  }

  return (
    <div className="pd-tabs-wrap">
      <div className="pd-tabs" role="tablist">
        {tabs.map((item) => (
          <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={tab === item.key}
            className={`pd-tab${tab === item.key ? " is-active" : ""}`}
            onClick={() => setTab(item.key)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="pd-list">
        {blocks.map((block, index) =>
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
    </div>
  );
}
