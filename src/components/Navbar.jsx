import React, { useEffect, useRef, useState } from "react";
import BranchedMenu from "./BranchedMenu";
import { Icon } from "./Icons";
import { GITHUB_REPO_URL } from "../constants";

const sections = [
  {
    label: "Product",
    children: [
      { label: "Features", value: "features" },
      { label: "Interactive workbench", value: "workbench" },
    ],
  },
  {
    label: "Learn more",
    children: [
      { label: "Benchmarks", value: "benchmarks" },
      { label: "Compare", value: "compare" },
      { label: "FAQ", value: "faq" },
    ],
  },
  { label: "Download for Windows", value: "download" },
];

export function Navbar({ theme, toggleTheme, onOpenCommandPalette }) {
  const [open, setOpen] = useState(false);
  const disclosure = useRef(null);
  const trigger = useRef(null);
  const panel = useRef(null);

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector("button")?.focus();

    function dismiss(event) {
      if (!disclosure.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  function goToSection(id) {
    setOpen(false);
    const section = document.getElementById(id);
    if (!section) return;
    window.location.hash = id;
    section.scrollIntoView({ block: "start" });
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="#" className="site-brand" aria-label="PDFCatalyst home">
          <img src="/pdfix-logo.png" width="28" height="28" alt="" />
          <span>PDFCatalyst</span>
        </a>

        <div className="site-header-actions">
          <button type="button" className="site-header-icon" onClick={onOpenCommandPalette} aria-label="Search commands" title="Search commands">
            <Icon name="search" size={17} />
          </button>
          <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" className="site-header-icon site-header-github" aria-label="View app source on GitHub">
            <Icon name="github" size={17} />
          </a>
          <button type="button" className="site-header-icon" onClick={toggleTheme} aria-label="Toggle theme" title="Toggle theme">
            <Icon name={theme === "dark" ? "sun" : "moon"} size={17} />
          </button>
          <a href="#download" className="btn-primary site-header-download">
            <Icon name="download" size={14} />
            <span>Download</span>
          </a>
          <div
            ref={disclosure}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && open) {
                event.stopPropagation();
                setOpen(false);
                trigger.current?.focus();
              }
            }}
          >
            <button
              ref={trigger}
              type="button"
              className="site-menu-toggle"
              aria-label="Site menu"
              aria-expanded={open}
              aria-controls={open ? "site-menu" : undefined}
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? "x" : "layers"} size={17} />
              <span>Menu</span>
            </button>
            {open && (
              <div ref={panel} id="site-menu" className="site-menu-panel">
                <BranchedMenu
                  items={sections}
                  defaultOpen={[0, 1]}
                  defaultActive="overview"
                  width={320}
                  rowHeight={44}
                  color="var(--text-primary)"
                  accentColor="var(--site-accent)"
                  lineColor="var(--border-subtle)"
                  onSelect={goToSection}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
