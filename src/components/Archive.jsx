import { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects.js";
import ProjectVisual from "./ProjectVisual.jsx";
import Reveal from "./Reveal.jsx";
import { ArrowRight } from "./icons.jsx";

export default function Archive({ onOpen }) {
  const [hoverId, setHoverId] = useState(null);
  const [finePointer, setFinePointer] = useState(false);
  const previewRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    setFinePointer(window.matchMedia("(pointer: fine)").matches);
  }, []);

  const onMove = (e) => {
    if (!finePointer || !previewRef.current) return;
    previewRef.current.style.left = `${e.clientX + 28}px`;
    previewRef.current.style.top = `${e.clientY - 90}px`;
  };

  return (
    <section className="archive section" id="archive" ref={sectionRef} onMouseMove={onMove}>
      <div className="section__inner">
        <Reveal variant="mask">
          <div className="section-head">
            <span className="eyebrow">PROJECT ARCHIVE</span>
            <h2 className="section-headline">ALL THE WORK.</h2>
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
            {projects.map((project) => (
              <button
                type="button"
                className="archive__row"
                key={project.id}
                data-cursor="view"
                onClick={() => onOpen(project.id)}
                onMouseEnter={() => setHoverId(project.id)}
                onMouseLeave={() => setHoverId(null)}
              >
                <span className="archive__row-title">{project.title}</span>
                <span className="archive__row-type">{project.type}</span>
                <span className="archive__row-year">{project.year}</span>
                <ArrowRight size={18} className="archive__row-arrow" />
              </button>
            ))}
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
            <span className="archive__preview-label">{projects.find((p) => p.id === hoverId).title}</span>
          </>
        )}
      </div>
    </section>
  );
}