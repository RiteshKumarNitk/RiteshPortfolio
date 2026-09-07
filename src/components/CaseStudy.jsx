import { useEffect } from "react";
import { projects, getProject } from "../data/projects.js";
import ProjectVisual from "./ProjectVisual.jsx";
import Reveal from "./Reveal.jsx";
import { ArrowRight, Close } from "./icons.jsx";

function nextProjectTitle(id) {
  const i = projects.findIndex((p) => p.id === id);
  const next = projects[(i + 1) % projects.length];
  return next.title;
}

export default function CaseStudy({ project, onClose, onNext }) {
  useEffect(() => {
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project.id, onClose]);

  const idx = project.index;

  return (
    <div className="case-study" role="dialog" aria-modal="true" aria-label={`${project.title} — case study`}>
      <header className="cs-nav">
        <button type="button" className="text-link cs-nav__back" onClick={onClose} data-cursor="open">
          <Close size={15} />
          BACK TO WORK
        </button>
        <span className="cs-nav__brand">RITESH®</span>
      </header>

      <div className="cs-hero">
        <p className="cs-meta eyebrow">{idx} — {project.type.toUpperCase()} — {project.year}</p>
        <h2 className="cs-tagline cs-reveal">{project.tagline}</h2>
        <div className="cs-visual cs-reveal cs-reveal--delay">
          <ProjectVisual id={project.id} />
        </div>
      </div>

      <div className="cs-body">
        <Reveal>
          <section className="cs-section cs-overview">
            <span className="cs-label">OVERVIEW</span>
            <p className="cs-statement">{project.overview}</p>
          </section>
        </Reveal>

        <Reveal>
          <section className="cs-section cs-problem">
            <span className="cs-label">THE PROBLEM</span>
            <div className="cs-content">
              <p>{project.problem}</p>
              {project.compare && (
                <div className="cs-compare" aria-hidden="true">
                  <div className="cs-compare__col">
                    <span className="cs-compare__label">BEFORE</span>
                    {project.compare.before.map((item) => (
                      <span className="cs-compare__item" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <span className="cs-compare__arrow">
                    <ArrowRight size={22} />
                  </span>
                  <div className="cs-compare__col">
                    <span className="cs-compare__label">AFTER</span>
                    {project.compare.after.map((item) => (
                      <span className="cs-compare__item cs-compare__item--ok" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="cs-section cs-system">
            <span className="cs-label">THE SYSTEM</span>
            <div className="cs-content">
              <p>{project.system}</p>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="cs-section cs-features">
            <span className="cs-label">KEY FEATURES</span>
            <div className="cs-features-list">
              {project.features.map((f) => (
                <div className="cs-feature" key={f.n}>
                  <span className="cs-feature__num">{f.n}</span>
                  <div className="cs-feature__body">
                    <h3 className="cs-feature__title">{f.title}</h3>
                    <p className="cs-feature__line">{f.line}</p>
                    <p className="cs-feature__desc">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="cs-section cs-tech">
            <span className="cs-label">TECHNOLOGY</span>
            <div className="cs-tech-list">
              {project.tech.map((t) => (
                <div className="cs-tech-row" key={t.group}>
                  <span>{t.group}</span>
                  <strong>{t.items}</strong>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="cs-section cs-outcome">
            <span className="cs-label">OUTCOME</span>
            <p className="cs-statement">{project.outcome}</p>
          </section>
        </Reveal>

        <button
          type="button"
          className="cs-next"
          data-cursor="view"
          onClick={() => onNext(project.id)}
        >
          <span className="cs-next__label">NEXT PROJECT</span>
          <span className="cs-next__title">
            {nextProjectTitle(project.id)}
            <ArrowRight size={28} />
          </span>
        </button>
      </div>
    </div>
  );
}