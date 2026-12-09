import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import FlowingMenu from "./FlowingMenu";

const InfiniteMenu = lazy(() => import("./InfiniteMenu"));

const shortcuts = [
  { text: "PDF tools", link: "#features", marquee: "Explore the PDF tools", image: "/media/document_audit.jpg" },
  { text: "Try the demo", link: "#workbench", marquee: "Try the interactive workbench", image: "/media/blueprint_cad.jpg" },
  { text: "Performance", link: "#benchmarks", marquee: "See performance figures", image: "/media/silicon_hardware.jpg" },
  { text: "Download", link: "#download", marquee: "Get PDFCatalyst for Windows", image: "/media/terminal_code.jpg" },
];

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
          <FlowingMenu
            items={shortcuts}
            ariaLabel="Explore PDFCatalyst"
            align="left"
            showArrow
            intro={false}
            speed={36}
            stretch={0.35}
            bandInset={5}
            bandRadius={10}
            textColor="var(--text-primary)"
            bgColor="var(--bg-surface)"
            borderColor="var(--border-subtle)"
            marqueeBgColor="#99f6e4"
            marqueeTextColor="#082f35"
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
                accentColor="#99f6e4"
                onUnavailable={() => setUnavailable(true)}
              />
            </Suspense>
          ) : <PreviewGrid />}
        </div>
      </div>
    </section>
  );
}
