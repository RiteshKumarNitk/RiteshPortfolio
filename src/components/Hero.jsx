import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "./icons.jsx";

const WORDS = ["USE", "LOVE", "NEED", "TRUST"];

/**
 * Editorial hero. The final word of the headline cycles through
 * USE / LOVE / NEED / TRUST based on cursor position across the section.
 */
export default function Hero({ loaded }) {
  const [wordIdx, setWordIdx] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return undefined;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const f = (e.clientX - r.left) / r.width;
      setWordIdx(Math.max(0, Math.min(WORDS.length - 1, Math.floor(f * WORDS.length))));
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, []);

  // Delays restart when the loader finishes, so the reveal is visible.
  const delay = (s) => (loaded ? s : `${Number.parseFloat(s) + 1.7}s`);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__inner">
        <p className="hero__eyebrow hero-anim" style={{ animationDelay: delay("0.05s") }}>
          <span className="eyebrow">FULL-STACK SOFTWARE ENGINEER · JAIPUR, INDIA</span>
        </p>

        <h1 className="hero-headline" style={{ animationDelay: delay("0.18s") }}>
          <span className="hero-headline__line">BUILDING DIGITAL</span>
          <span className="hero-headline__line">THINGS THAT</span>
          <span className="hero-headline__line">
            PEOPLE{" "}
            <span className="hero-word">
              {WORDS.map((w, i) => (
                <span
                  key={w}
                  className={`hero-word__inner ${i === wordIdx ? "is-active" : ""}`}
                >
                  {w}.
                </span>
              ))}
            </span>
          </span>
        </h1>

        <div className="hero__bottom">
          <p className="hero__desc hero-anim" style={{ animationDelay: delay("0.5s") }}>
            I'm Ritesh — a full-stack software engineer based in Jaipur. For over four
            years I've designed and built enterprise and government platforms end to
            end: citizen portals, mobile apps, GIS systems, and the operations tools
            behind them.
          </p>
          <p className="hero__scroll hero-anim" style={{ animationDelay: delay("0.7s") }}>
            SCROLL TO EXPLORE
            <ArrowDown size={15} className="hero__scroll-arrow" />
          </p>
        </div>
      </div>
    </section>
  );
}