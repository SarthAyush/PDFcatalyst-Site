import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import LineSidebar from "./LineSidebar";

const InfiniteMenu = lazy(() => import("./InfiniteMenu"));

const shortcutLabels = ["PDF tools", "Try the demo", "Performance", "Download"];
const shortcutLinks = ["#features", "#workbench", "#benchmarks", "#download"];

const previews = [
  { image: "/media/document_audit.jpg", link: "#workbench", title: "Redaction", description: "Remove sensitive text." },
  { image: "/media/blueprint_cad.jpg", link: "#workbench", title: "CAD measurement", description: "Calibrate and measure plans." },
  { image: "/media/terminal_code.jpg", link: "#features", title: "On-device OCR", description: "Extract text from scans." },
  { image: "/app-screenshot.png", link: "#features", title: "Page Studio", description: "Organize and batch-process PDFs." },
];

function PreviewGrid() {
  return (
    <div className="product-explorer-grid">
      {previews.map(({ image, link, title }) => (
        <a key={title} href={link}>
          <img src={image} alt="" loading="lazy" />
          <span>{title}</span>
        </a>
      ))}
    </div>
  );
}

export function ProductExplorer({ theme }) {
  const galleryRef = useRef(null);
  const [nearGallery, setNearGallery] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearGallery(true);
        observer.disconnect();
      }
    }, { rootMargin: "200px" });
    observer.observe(galleryRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="product-explorer max-w-6xl mx-auto px-4 sm:px-6" aria-labelledby="explore-title">
      <h2 id="explore-title">Explore PDFCatalyst</h2>
      <div className="product-explorer-layout">
        <div className="product-explorer-menu">
          <LineSidebar
            items={shortcutLabels}
            hrefs={shortcutLinks}
            ariaLabel="Explore sections"
            showIndex={false}
            markerLength={28}
            markerGap={14}
            itemGap={10}
            maxShift={8}
            textColor="var(--text-secondary)"
            accentColor="var(--site-accent)"
            markerColor="var(--site-accent-line)"
          />
        </div>
        <div ref={galleryRef} className="product-explorer-gallery">
          {nearGallery && !unavailable ? (
            <Suspense fallback={<PreviewGrid />}>
              <InfiniteMenu
                items={previews}
                count={42}
                zoom={1.25}
                autoplay={0}
                intro={false}
                grayscale={false}
                dim={0.24}
                theme={theme}
                accentColor={theme === "light" ? "#5635be" : "#c3b3ff"}
                onUnavailable={() => setUnavailable(true)}
              />
            </Suspense>
          ) : <PreviewGrid />}
        </div>
      </div>
    </section>
  );
}
