import { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects.js";
import ProjectVisual from "./ProjectVisual.jsx";
import Reveal from "./Reveal.jsx";
import { ArrowRight } from "./icons.jsx";

const ARCHIVE_FILTERS = [
  { id: "all", label: "ALL (TOP FIRST)" },
  { id: "enterprise", label: "ENTERPRISE / JDA" },
  { id: "github", label: "GITHUB · PUBLIC" },
  { id: "games", label: "GAMES" },
  { id: "private", label: "PRIVATE REPOS" },
];

export default function Archive({ onOpen, searchQuery = "", onSearchChange }) {
  const [hoverId, setHoverId] = useState(null);
  const [finePointer, setFinePointer] = useState(false);
  const [filter, setFilter] = useState("all");
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const previewRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    setLocalQuery(searchQuery);
    if (searchQuery) setFilter("all");
  }, [searchQuery]);

  const handleQuery = (val) => {
    setLocalQuery(val);
    onSearchChange?.(val);
  };

  const onMove = (e) => {
    if (!finePointer || !previewRef.current) return;
    previewRef.current.style.left = `${e.clientX + 28}px`;
    previewRef.current.style.top = `${e.clientY - 90}px`;
  };

  const ordered =
    filter === "all" && !localQuery.trim()
      ? [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
      : projects;

  const filtered = ordered.filter((p) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "games"
        ? p.category === "games"
        : filter === "private"
          ? p.visibility === "private"
          : filter === "github"
            ? p.source === "github" && p.visibility !== "private"
            : p.source === filter);
    if (!matchesFilter) return false;
    if (!localQuery.trim()) return true;
    const q = localQuery.trim().toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.stack && p.stack.some((s) => s.toLowerCase().includes(q))) ||
      p.tech.some((t) => t.items.toLowerCase().includes(q))
    );
  });

  return (
    <section className="archive section" id="archive" ref={sectionRef} onMouseMove={onMove}>
      <div className="section__inner">
        <Reveal variant="mask">
          <div className="section-head section-head--work">
            <div>
              <span className="eyebrow">PROJECT ARCHIVE</span>
              <h2 className="section-headline">ALL THE WORK.</h2>
            </div>

            <div className="archive__controls">
              <div className="filter-tabs" role="tablist" aria-label="Filter all projects">
                {ARCHIVE_FILTERS.map((f) => (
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
              <div className="archive__search-wrap">
                <input
                  type="search"
                  className="archive__search"
                  placeholder="Search project, game, or stack (e.g. Next.js, Ludo, Flutter)..."
                  value={localQuery}
                  onChange={(e) => handleQuery(e.target.value)}
                  aria-label="Search projects"
                />
                {localQuery && (
                  <button
                    type="button"
                    className="archive__clear"
                    onClick={() => handleQuery("")}
                  >
                    CLEAR
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="archive__table">
            <div className="archive__head-row" aria-hidden="true">
              <span>PROJECT</span>
              <span>TYPE</span>
              <span>YEAR</span>
              <span />
            </div>
            {filtered.length === 0 ? (
              <p className="archive__empty">
                No projects match &ldquo;{localQuery}&rdquo;.{" "}
                <button type="button" className="text-link" onClick={() => handleQuery("")}>
                  RESET FILTER
                </button>
              </p>
            ) : (
              filtered.map((project) => (
                <div
                  className="archive__row"
                  key={project.id}
                  role="button"
                  tabIndex={0}
                  data-cursor="view"
                  onClick={() => onOpen(project.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpen(project.id);
                    }
                  }}
                  onMouseEnter={() => setHoverId(project.id)}
                  onMouseLeave={() => setHoverId(null)}
                >
                  <div className="archive__row-main">
                    <span className="archive__row-title">{project.title}</span>
                    <span
                      className={`archive__badge ${
                        project.category === "games"
                          ? "archive__badge--games"
                          : project.visibility === "private"
                            ? "archive__badge--priv"
                            : project.source === "github"
                              ? "archive__badge--gh"
                              : ""
                      }`}
                    >
                      {project.category === "games"
                        ? project.visibility === "private"
                          ? "GAME · PRIVATE"
                          : "GAME"
                        : project.visibility === "private"
                          ? "PRIVATE"
                          : project.source === "github"
                            ? "GITHUB"
                            : "JDA"}
                    </span>
                  </div>
                  <span className="archive__row-type">{project.type}</span>
                  <div className="archive__row-right">
                    <span className="archive__row-year">{project.year}</span>
                    {project.githubUrl && project.visibility !== "private" && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="archive__ext"
                        onClick={(e) => e.stopPropagation()}
                      >
                        REPO ↗
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="archive__ext"
                        onClick={(e) => e.stopPropagation()}
                      >
                        LIVE ↗
                      </a>
                    )}
                    {project.playStoreUrl && (
                      <a
                        href={project.playStoreUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="archive__ext"
                        onClick={(e) => e.stopPropagation()}
                      >
                        PLAY ↗
                      </a>
                    )}
                  </div>
                  <ArrowRight size={18} className="archive__row-arrow" />
                </div>
              ))
            )}
          </div>
        </Reveal>
      </div>

      <div
        className={`archive__preview ${hoverId ? "is-visible" : ""}`}
        ref={previewRef}
        aria-hidden="true"
      >
        {hoverId && (
          <>
            <ProjectVisual id={hoverId} />
            <span className="archive__preview-label">
              {projects.find((p) => p.id === hoverId)?.title}
            </span>
          </>
        )}
      </div>
    </section>
  );
}
