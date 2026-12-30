import { useEffect, useState } from "react";

const LINKS = [
  ["Work", "work"],
  ["About", "about"],
  ["Archive", "archive"],
  ["Contact", "contact"],
];

export default function Nav({ onNavigate, onOpenPalette, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav__inner">
        <a
          className="nav__brand"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("top");
          }}
        >
          RITESH<span className="nav__reg">®</span>
        </a>
        <nav className="nav__links" aria-label="Primary">
          {LINKS.map(([label, target]) => (
            <a
              key={target}
              className="nav__link"
              href={`#${target}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(target);
              }}
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            className="nav__link nav__resume"
            onClick={onOpenResume}
          >
            Resume
          </button>
          <button
            type="button"
            className="nav__cmd"
            onClick={onOpenPalette}
            aria-label="Open quick project launcher"
          >
            ⌘K
          </button>
        </nav>
      </div>
    </header>
  );
}
