import { useEffect, useRef } from "react";
import { techGroups } from "../data/tech.js";
import Reveal from "./Reveal.jsx";

/**
 * The dark "technical core" section. Floating technology nodes drift subtly
 * with cursor movement (depth-based parallax, desktop only) and filter
 * matching projects on click.
 */
export default function TechEcosystem({ onSelectTech }) {
  const fieldRef = useRef(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field || !window.matchMedia("(pointer: fine)").matches) return undefined;

    const chips = [...field.querySelectorAll(".tech__chip")];
    let tx = 0;
    let ty = 0;
    let curX = 0;
    let curY = 0;
    let raf;

    const onMove = (e) => {
      const r = field.getBoundingClientRect();
      curX = (e.clientX - r.left) / r.width - 0.5;
      curY = (e.clientY - r.top) / r.height - 0.5;
    };

    const loop = () => {
      tx += (curX - tx) * 0.06;
      ty += (curY - ty) * 0.06;
      for (const chip of chips) {
        const depth = Number(chip.dataset.depth || 0.5);
        chip.style.transform = `translate3d(${tx * depth * 44}px, ${ty * depth * 32}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    field.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      field.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="tech">
      <div className="tech__grid" aria-hidden="true" />
      <div className="tech__glow" aria-hidden="true" />
      <div className="section__inner">
        <Reveal variant="mask">
          <div className="section-head section-head--work">
            <div>
              <span className="eyebrow eyebrow--on-dark">TECHNOLOGY ECOSYSTEM</span>
              <h2 className="section-headline section-headline--on-dark">THE TECHNICAL CORE.</h2>
            </div>
            <span className="tech__hint">CLICK ANY STACK TO FILTER PROJECTS ↓</span>
          </div>
        </Reveal>

        <div className="tech__field" ref={fieldRef}>
          {techGroups.map((group, gi) => (
            <div className="tech__group" key={group.label}>
              <h3 className="tech__group-label">
                <span className="tech__group-dot" style={{ opacity: 0.4 + gi * 0.12 }} />
                {group.label}
              </h3>
              <div className="tech__chips">
                {group.items.map((item) => (
                  <button
                    type="button"
                    className="tech__chip"
                    key={item.name}
                    data-depth={item.depth}
                    style={{ "--depth": item.depth }}
                    onClick={() => onSelectTech?.(item.name)}
                    title={`Filter projects using ${item.name}`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
