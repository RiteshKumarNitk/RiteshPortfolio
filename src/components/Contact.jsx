import { useEffect, useRef } from "react";
import Reveal from "./Reveal.jsx";
import { ArrowRight } from "./icons.jsx";

const EMAIL = "riteshkumar.nitk21@gmail.com";
const PHONE = "+91 89468 87702";
const PHONE_HREF = "tel:+918946887702";

export default function Contact() {
  const ctaRef = useRef(null);

  useEffect(() => {
    const el = ctaRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return undefined;

    const inner = el.firstElementChild;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      inner.style.transform = `translate(${dx * 0.18}px, ${dy * 0.26}px)`;
    };
    const onLeave = () => {
      inner.style.transform = "";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <section className="contact" id="contact">
      <div className="contact__noise" aria-hidden="true" />
      <div className="section__inner">
        <Reveal variant="mask">
          <p className="contact__eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2 className="contact__headline">
            HAVE SOMETHING
            <br />
            WORTH BUILDING?
          </h2>
        </Reveal>

        <div className="contact__cta-wrap" ref={ctaRef}>
          <a
            className="contact__cta"
            href={`mailto:${EMAIL}`}
            data-cursor="open"
          >
            LET'S TALK
            <ArrowRight size={34} className="contact__cta-arrow" />
          </a>
        </div>

        <div className="contact__meta">
          <div className="contact__direct">
            <a className="contact__mail" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <a className="contact__phone" href={PHONE_HREF}>
              {PHONE}
            </a>
          </div>
          <div className="contact__socials">
            <a
              href="https://www.linkedin.com/in/ritesh-kumar-nitk"
              target="_blank"
              rel="noreferrer"
              className="contact__social"
            >
              LINKEDIN ↗
            </a>
            <a
              href="https://github.com/RiteshKumarNitk"
              target="_blank"
              rel="noreferrer"
              className="contact__social"
            >
              GITHUB ↗
            </a>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="section__inner footer__inner">
          <span>© 2026 RITESH</span>
          <span>DESIGNED &amp; BUILT BY RITESH</span>
          <a href="#top" className="footer__top" onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}>
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </section>
  );
}