import { useEffect, useState } from "react";
import { projects, getProject } from "./data/projects.js";
import Loader from "./components/Loader.jsx";
import Cursor from "./components/Cursor.jsx";
import ProgressBar from "./components/ProgressBar.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Work from "./components/Work.jsx";
import CaseStudy from "./components/CaseStudy.jsx";
import Capabilities from "./components/Capabilities.jsx";
import TechEcosystem from "./components/TechEcosystem.jsx";
import About from "./components/About.jsx";
import Archive from "./components/Archive.jsx";
import Contact from "./components/Contact.jsx";

function scrollToTarget(target) {
  if (target === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  }
}

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoaded(true);
      setLoaderGone(true);
      return undefined;
    }
    const t1 = setTimeout(() => setLoaded(true), 1600);
    const t2 = setTimeout(() => setLoaderGone(true), 2450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    if (!loaderGone) {
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.documentElement.style.overflow = "";
      };
    }
    return undefined;
  }, [loaderGone]);

  const active = getProject(activeId);

  const openProject = (id) => setActiveId(id);
  const closeProject = () => setActiveId(null);
  const nextProject = (id) => {
    const i = projects.findIndex((p) => p.id === id);
    setActiveId(projects[(i + 1) % projects.length].id);
  };
  const navigate = (target) => {
    if (activeId) {
      setActiveId(null);
      setTimeout(() => scrollToTarget(target), 120);
    } else {
      scrollToTarget(target);
    }
  };

  return (
    <div className="app">
      {!loaderGone && <Loader done={loaded} />}
      <ProgressBar />
      <Cursor />
      <Nav onNavigate={navigate} />
      <main>
        {active ? (
          <CaseStudy project={active} onClose={closeProject} onNext={nextProject} />
        ) : (
          <>
            <Hero loaded={loaded} />
            <Work onOpen={openProject} />
            <Capabilities />
            <TechEcosystem />
            <About />
            <Archive onOpen={openProject} />
            <Contact />
          </>
        )}
      </main>
    </div>
  );
}