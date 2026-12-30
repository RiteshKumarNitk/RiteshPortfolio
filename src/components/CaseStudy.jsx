import { useEffect, useState } from "react";
import { projects } from "../data/projects.js";
import ProjectVisual from "./ProjectVisual.jsx";
import Reveal from "./Reveal.jsx";
import { ArrowRight, Close } from "./icons.jsx";

function nextProjectTitle(id) {
  const i = projects.findIndex((p) => p.id === id);
  const next = projects[(i + 1) % projects.length];
  return next.title;
}

export default function CaseStudy({ project, onClose, onNext, onSelect }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const copyShareLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#project/${project.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.hash = `project/${project.id}`;
    }
  };

  return (
    <div className="case-study" role="region" aria-label={`${project.title} — case study`}>
      <header className="cs-nav">
        <button type="button" className="text-link cs-nav__back" onClick={onClose} data-cursor="open">
          <Close size={15} />
          BACK TO WORK
        </button>

        <div className="cs-nav__actions">
          <select
            className="cs-nav__select"
            aria-label="Switch project"
            value={project.id}
            onChange={(e) => onSelect(e.target.value)}
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.index} — {p.title}
              </option>
            ))}
          </select>

          <button type="button" className="cs-nav__share" onClick={copyShareLink}>
            {copied ? "LINK COPIED ✓" : "COPY SHARE LINK"}
          </button>
        </div>
      </header>

      <div className="cs-hero">
        <p className="cs-meta eyebrow">
          {project.index} — {project.type.toUpperCase()} — {project.year}
          {project.source === "github" ? " — GITHUB" : " — JDA ENTERPRISE"}
        </p>
        <h2 className="cs-tagline cs-reveal">{project.tagline}</h2>

        {(project.liveUrl || project.playStoreUrl || project.githubUrl || project.stack) && (
          <div className="cs-hero__bar">
            {project.stack && (
              <div className="project-tags">
                {project.stack.map((tag) => (
                  <span className="project-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <div className="cs-hero__links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cs-pill cs-pill--primary"
                >
                  LIVE SITE ↗
                </a>
              )}
              {project.playStoreUrl && (
                <a
                  href={project.playStoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cs-pill"
                >
                  GOOGLE PLAY ↗
                </a>
              )}
              {project.githubUrl && project.visibility !== "private" && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cs-pill"
                >
                  VIEW ON GITHUB ↗
                </a>
              )}
            </div>
          </div>
        )}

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

        {project.whyBuilt && (
          <Reveal>
            <section className="cs-section">
              <span className="cs-label">WHY WE BUILT IT</span>
              <div className="cs-content">
                <p>{project.whyBuilt}</p>
              </div>
            </section>
          </Reveal>
        )}

        {project.howItWorks && (
          <Reveal>
            <section className="cs-section">
              <span className="cs-label">HOW IT WORKS</span>
              <div className="cs-content">
                <p>{project.howItWorks}</p>
              </div>
            </section>
          </Reveal>
        )}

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
            <span className="cs-label">ARCHITECTURE</span>
            <div className="cs-content">
              <p>{project.system}</p>
            </div>
          </section>
        </Reveal>

        {project.contributions && project.contributions.length > 0 && (
          <Reveal>
            <section className="cs-section">
              <span className="cs-label">TECHNICAL CONTRIBUTIONS</span>
              <ul className="cs-contrib-list">
                {project.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </Reveal>
        )}

        {project.scopeStatus && project.scopeStatus.length > 0 && (
          <Reveal>
            <section className="cs-section">
              <span className="cs-label">VERIFIED SCOPE</span>
              <div className="cs-scope-list">
                {project.scopeStatus.map((row) => (
                  <div className="cs-scope-row" key={row.label}>
                    <span
                      className={`cs-scope-badge ${
                        row.label.includes("FULLY")
                          ? "cs-scope-badge--ok"
                          : row.label.includes("PRE-LAUNCH") || row.label.includes("UI") || row.label.includes("NOT IN")
                            ? "cs-scope-badge--demo"
                            : "cs-scope-badge--partial"
                      }`}
                    >
                      {row.label}
                    </span>
                    <p>{row.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {project.gallery && project.gallery.length > 0 && (
          <Reveal>
            <section className="cs-section">
              <span className="cs-label">LIVE SCREENSHOTS</span>
              <div className="cs-gallery">
                {project.gallery.map((item) => (
                  <figure className="cs-gallery__item" key={item.src}>
                    <img src={item.src} alt={item.caption} loading="lazy" />
                    <figcaption>{item.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          </Reveal>
        )}

        {project.id === "jdaservices" && (
          <Reveal>
            <section className="cs-section">
              <span className="cs-label">LIVE PORTALS</span>
              <div className="cs-gallery">
                <figure className="cs-gallery__item">
                  <img
                    src="/projects/jdaservices.png"
                    alt="JDA Online Service Application 6-step portal"
                    loading="lazy"
                  />
                  <figcaption>JDASERVICES — 6-Step Citizen Application Portal (jdaservices.vercel.app)</figcaption>
                </figure>
                <figure className="cs-gallery__item">
                  <img
                    src="/projects/jdajaipur.png"
                    alt="JDA Jaipur bilingual infrastructure project brief"
                    loading="lazy"
                  />
                  <figcaption>JDAJAIPUR — Public Infrastructure Brief Showcase (jdajaipur.vercel.app)</figcaption>
                </figure>
              </div>
            </section>
          </Reveal>
        )}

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
