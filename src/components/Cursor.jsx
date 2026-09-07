import { useEffect, useRef } from "react";

/**
 * Refined custom cursor (desktop only):
 * - small black dot that follows closely
 * - trailing ring, slightly delayed
 * - expands to "VIEW" over project visuals, "OPEN" over primary CTAs
 * - native cursor is hidden via `html.has-cursor`
 */
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    document.documentElement.classList.add("has-cursor");
    const dot = dotRef.current;
    const ring = ringRef.current;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let dx = mx;
    let dy = my;
    let rx = mx;
    let ry = my;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      document.documentElement.classList.add("cursor-ready");
    };

    const loop = () => {
      dx += (mx - dx) * 0.5;
      dy += (my - dy) * 0.5;
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      dot.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    const onOver = (e) => {
      const target = e.target.closest?.("[data-cursor]");
      const interactive = e.target.closest?.("a, button, [role='button'], [tabindex]");
      ring.classList.remove("cursor--view", "cursor--open", "cursor--link");
      if (target) {
        if (target.dataset.cursor === "view") {
          ring.classList.add("cursor--view");
          labelRef.current.textContent = "VIEW";
        } else if (target.dataset.cursor === "open") {
          ring.classList.add("cursor--open");
          labelRef.current.textContent = "OPEN";
        }
      } else if (interactive) {
        ring.classList.add("cursor--link");
      }
    };

    const onOut = (e) => {
      if (!e.relatedTarget) {
        ring.classList.remove("cursor--view", "cursor--open", "cursor--link");
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.documentElement.classList.remove("has-cursor", "cursor-ready");
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div className="cursor__dot" ref={dotRef} />
      <div className="cursor__ring" ref={ringRef}>
        <span className="cursor__label" ref={labelRef} />
      </div>
    </div>
  );
}