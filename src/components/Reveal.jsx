import { useEffect, useRef, useState } from "react";

/**
 * Scroll-reveal wrapper. Adds `.is-visible` once the element enters the
 * viewport; CSS drives the actual transition. Reduced motion is handled
 * in CSS (reveals render visible immediately).
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  as: Tag = "div",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return undefined;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        // Use the *unclipped* border box: clip-path based reveals
        // (inset 100%) report intersectionRatio 0 in Blink, so we
        // decide visibility from the element's layout position instead.
        const r = entry.boundingClientRect;
        const vh = window.innerHeight || document.documentElement.clientHeight;
        if (r.bottom > 0 && r.top < vh * 0.94) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0 },
    );
    io.observe(el);
    // Fire immediately for elements already in view at mount.
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (r.bottom > 0 && r.top < vh * 0.94) setVisible(true);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}