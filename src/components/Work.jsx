import { useState } from "react";
import { projects } from "../data/projects.js";
import ProjectVisual from "./ProjectVisual.jsx";
import Reveal from "./Reveal.jsx";
import { ArrowRight } from "./icons.jsx";

const FILTERS = [
  { id: "top", label: "TOP PROJECTS" },
  { id: "enterprise", label: "ENTERPRISE · JDA" },
  { id: "github", label: "GITHUB · PUBLIC" },
  { id: "mobile-ai", label: "MOBILE & APPS" },
  { id: "games", label: "GAMES" },
];

export default function Work({ onOpen }) {
  const [filter, setFilter] = useState("top");

  const visibleProjects = projects.filter((p) => {
    if (filter === "top") return p.featured;
    if (filter === "games") return p.category === "games";
    if (filter === "mobile-ai") {
      return p.category === "mobile-ai" || p.id === "jda-mobile" || p.id === "ludo-flutter";
    }
    if (filter === "github") return p.source === "github" && p.visibility !== "private" && p.category !== "games";
    return p.source === filter;
  });

  return (
    <section className="work section" id="work">
      <div className="section__inner">
        <Reveal variant="mask">
          <div className="section-head section-head--work">
            <div>
              <span className="eyebrow">SELECTED WORK</span>
              <h2 className="section-headline">PROJECTS WITH A JOB TO DO.</h2>
            </div>

            <div className="filter-tabs" role="tablist" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  className={`filter-tab ${filter === f.id ? "is-active" : ""}`}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {visibleProjects.map((project, i) => (
          <article className="work-item" key={`${filter}-${project.id}`}>
            <Reveal>
              <div className="work-item__head">
                <span className="work-item__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="work-item__title">{project.title}</h3>
                <span className="work-item__type">
                  {project.type.toUpperCase()}
                  {project.visibility === "private"
                    ? " · PRIVATE"
                    : project.source === "github"
                      ? " · GITHUB"
                      : " · JDA"}
                </span>
              </div>
            </Reveal>

            <div className="work-item__body">
              <Reveal delay={60} className="work-item__text">
                <p className="work-item__desc">{project.description}</p>

                <div className="work-item__qa">
                  <div className="work-item__qa-row">
                    <span>WHY WE BUILT IT</span>
                    <p>{project.whyBuilt}</p>
                  </div>
                  <div className="work-item__qa-row">
                    <span>HOW IT WORKS</span>
                    <p>{project.howItWorks}</p>
                  </div>
                </div>

                {project.contributions && project.contributions.length > 0 && (
                  <ul className="work-item__contrib" aria-label="Technical contributions">
                    {project.contributions.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {project.stack && (
                  <div className="project-tags">
                    {project.stack.map((tag) => (
                      <span className="project-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="work-item__actions">
                  <button
                    type="button"
                    className="text-link work-item__cta"
                    data-cursor="view"
                    onClick={() => onOpen(project.id)}
                  >
                    FULL CASE STUDY
                    <ArrowRight size={15} />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link work-item__ext"
                    >
                      LIVE SITE ↗
                    </a>
                  )}

                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link work-item__ext"
                    >
                      PLAY STORE ↗
                    </a>
                  )}

                  {project.githubUrl && project.visibility !== "private" && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link work-item__ext"
                    >
                      GITHUB ↗
                    </a>
                  )}
                </div>
              </Reveal>

              <Reveal variant="scale" delay={120} className="work-item__visual-wrap">
                <div
                  className="work-item__visual"
                  role="button"
                  tabIndex={0}
                  data-cursor="view"
                  onClick={() => onOpen(project.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") onOpen(project.id);
                  }}
                >
                  <ProjectVisual id={project.id} />
                  <span className="work-item__overlay">
                    {project.screenshot ? "OPEN CASE STUDY & DETAILS" : "OPEN CASE STUDY"}
                  </span>
                </div>
              </Reveal>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
