import { projects } from "../data/projects.js";
import ProjectVisual from "./ProjectVisual.jsx";
import Reveal from "./Reveal.jsx";
import { ArrowRight } from "./icons.jsx";

export default function Work({ onOpen }) {
  return (
    <section className="work section" id="work">
      <div className="section__inner">
        <Reveal variant="mask">
          <div className="section-head">
            <span className="eyebrow">SELECTED WORK</span>
            <h2 className="section-headline">PROJECTS WITH A JOB TO DO.</h2>
          </div>
        </Reveal>

        {projects
          .filter((p) => p.featured)
          .map((project, i) => (
          <article className="work-item" key={project.id}>
            <Reveal>
              <div className="work-item__head">
                <span className="work-item__num">{project.index}</span>
                <h3 className="work-item__title">{project.title}</h3>
                <span className="work-item__type">{project.type.toUpperCase()}</span>
              </div>
            </Reveal>

            <div className="work-item__body">
              <Reveal delay={60} className="work-item__text">
                <p className="work-item__desc">{project.description}</p>
                <button
                  type="button"
                  className="text-link work-item__cta"
                  data-cursor="view"
                  onClick={() => onOpen(project.id)}
                >
                  VIEW CASE STUDY
                  <ArrowRight size={15} />
                </button>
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
                  <span className="work-item__overlay">OPEN CASE STUDY</span>
                </div>
              </Reveal>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}