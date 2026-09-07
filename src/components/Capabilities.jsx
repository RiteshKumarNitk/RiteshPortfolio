import { capabilities } from "../data/capabilities.js";
import Reveal from "./Reveal.jsx";
import { ArrowRight } from "./icons.jsx";

export default function Capabilities() {
  return (
    <section className="capabilities section">
      <div className="section__inner">
        <Reveal variant="mask">
          <div className="section-head section-head--row">
            <h2 className="section-headline">WHAT I BUILD.</h2>
            <span className="section-head__side">
              DESIGN → BUILD → SHIP
            </span>
          </div>
        </Reveal>

        <div className="cap-list">
          {capabilities.map((cap) => (
            <Reveal key={cap.n} className="cap-row">
              <span className="cap-row__num">{cap.n}</span>
              <h3 className="cap-row__title">{cap.title}</h3>
              <div className="cap-row__right">
                <div className="cap-row__desc-wrap">
                  <p className="cap-row__desc">{cap.desc}</p>
                </div>
                <ArrowRight size={18} className="cap-row__arrow" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}