import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "./icons.jsx";

const WORDS = ["USE", "LOVE", "NEED", "TRUST"];
const EMAIL = "riteshkumar.nitk21@gmail.com";

/**
 * Editorial hero. The final word of the headline cycles through
 * USE / LOVE / NEED / TRUST based on cursor position across the section.
 */
export default function Hero({ loaded, onExplore, onOpenPalette }) {
  const [wordIdx, setWordIdx] = useState(0);
  const [copied, setCopied] = useState(false);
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

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className={`hero ${loaded ? "is-ready" : ""}`} ref={heroRef}>
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__inner">
        <p className="hero__eyebrow hero-anim" style={{ animationDelay: "0.04s" }}>
          <span className="eyebrow">FULL-STACK SOFTWARE ENGINEER · JAIPUR, INDIA</span>
        </p>

        <h1 className="hero-headline" style={{ animationDelay: "0.12s" }}>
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
          <div className="hero__left hero-anim" style={{ animationDelay: "0.24s" }}>
            <p className="hero__desc">
              I'm Ritesh — a full-stack software engineer with 4.5+ years of experience
              building enterprise GovTech &amp; web/mobile systems using C#, ASP.NET Core,
              React.js, Next.js, Angular, Flutter, and SQL Server.
            </p>
            <div className="hero__actions">
              <button
                type="button"
                className="hero__btn hero__btn--primary"
                onClick={onExplore}
                data-cursor="open"
              >
                EXPLORE WORK
                <ArrowRight size={15} />
              </button>
              <button type="button" className="hero__btn" onClick={copyEmail}>
                {copied ? "EMAIL COPIED ✓" : "COPY EMAIL"}
              </button>
              <button type="button" className="hero__btn hero__btn--ghost" onClick={onOpenPalette}>
                QUICK JUMP ⌘K
              </button>
            </div>
          </div>

          <div className="hero__right hero-anim" style={{ animationDelay: "0.34s" }}>
            <div className="hero__facts">
              <span>4.5+ YRS EXP</span>
              <span>NITK MCA &apos;21</span>
              <span>E CONNECT · JDA</span>
            </div>
            <p className="hero__scroll">
              SCROLL TO EXPLORE
              <ArrowDown size={15} className="hero__scroll-arrow" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
