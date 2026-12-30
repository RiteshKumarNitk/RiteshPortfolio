import { useCallback, useEffect, useRef, useState } from "react";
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
import CommandPalette from "./components/CommandPalette.jsx";
import ResumeSheet from "./components/ResumeSheet.jsx";

function scrollToTarget(target) {
  if (target === "top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
  }
}

function readViewFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get("project");
  if (queryId && getProject(queryId)) return { view: "project", id: queryId };

  const hash = window.location.hash || "";
  if (hash === "#resume") return { view: "resume", id: null };

  const match = hash.match(/^#project\/([a-z0-9-]+)$/i);
  if (match && getProject(match[1])) return { view: "project", id: match[1] };

  return { view: "home", id: null };
}

export default function App() {
  const initialRoute = readViewFromUrl();
  const skipLoader = initialRoute.view !== "home";
  const [loaded, setLoaded] = useState(skipLoader);
  const [loaderGone, setLoaderGone] = useState(skipLoader);
  const [activeId, setActiveId] = useState(initialRoute.id);
  const [showResume, setShowResume] = useState(initialRoute.view === "resume");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [archiveSearch, setArchiveSearch] = useState("");
  const savedScrollRef = useRef(0);

  useEffect(() => {
    if (skipLoader || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoaded(true);
      setLoaderGone(true);
      return undefined;
    }
    const t1 = setTimeout(() => setLoaded(true), 650);
    const t2 = setTimeout(() => setLoaderGone(true), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [skipLoader]);

  useEffect(() => {
    if (!loaded) {
      document.documentElement.style.overflow = "hidden";
      return () => {
        document.documentElement.style.overflow = "";
      };
    }
    document.documentElement.style.overflow = "";
    return undefined;
  }, [loaded]);

  useEffect(() => {
    const syncFromUrl = () => {
      const next = readViewFromUrl();
      setActiveId(next.id);
      setShowResume(next.view === "resume");
      if (next.view !== "home") {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };
    window.addEventListener("popstate", syncFromUrl);
    window.addEventListener("hashchange", syncFromUrl);
    return () => {
      window.removeEventListener("popstate", syncFromUrl);
      window.removeEventListener("hashchange", syncFromUrl);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = getProject(activeId);
  const isSubView = Boolean(active || showResume);

  const openProject = useCallback(
    (id) => {
      if (!activeId && !showResume) {
        savedScrollRef.current = window.scrollY;
      }
      setShowResume(false);
      setActiveId(id);
      const nextUrl = `${window.location.pathname}${window.location.search}#project/${id}`;
      window.history.pushState({ projectId: id }, "", nextUrl);
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    [activeId, showResume],
  );

  const openResume = useCallback(() => {
    if (!activeId && !showResume) {
      savedScrollRef.current = window.scrollY;
    }
    setActiveId(null);
    setShowResume(true);
    const nextUrl = `${window.location.pathname}${window.location.search}#resume`;
    window.history.pushState({ resume: true }, "", nextUrl);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeId, showResume]);

  const closeSubView = useCallback(() => {
    setActiveId(null);
    setShowResume(false);
    const cleanUrl = `${window.location.pathname}${window.location.search}`;
    window.history.pushState(null, "", cleanUrl);
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedScrollRef.current, behavior: "instant" });
    });
  }, []);

  const nextProject = useCallback((id) => {
    const i = projects.findIndex((p) => p.id === id);
    const next = projects[(i + 1) % projects.length];
    setActiveId(next.id);
    const nextUrl = `${window.location.pathname}${window.location.search}#project/${next.id}`;
    window.history.pushState({ projectId: next.id }, "", nextUrl);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const navigate = useCallback(
    (target) => {
      if (isSubView) {
        setActiveId(null);
        setShowResume(false);
        const cleanUrl = `${window.location.pathname}${window.location.search}`;
        window.history.pushState(null, "", cleanUrl);
        setTimeout(() => scrollToTarget(target), 80);
      } else {
        scrollToTarget(target);
      }
    },
    [isSubView],
  );

  const handleSelectTech = useCallback((techName) => {
    const normalized = techName.includes("HTML5") ? "React" : techName;
    setArchiveSearch(normalized);
    setTimeout(() => scrollToTarget("archive"), 40);
  }, []);

  return (
    <div className="app">
      {!loaderGone && <Loader done={loaded} />}
      <ProgressBar />
      <Cursor />
      {!isSubView && (
        <Nav
          onNavigate={navigate}
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenResume={openResume}
        />
      )}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenProject={openProject}
        onNavigate={navigate}
        onOpenResume={openResume}
      />
      <main>
        {active ? (
          <CaseStudy
            key={active.id}
            project={active}
            onClose={closeSubView}
            onNext={nextProject}
            onSelect={openProject}
          />
        ) : showResume ? (
          <ResumeSheet onClose={closeSubView} />
        ) : (
          <>
            <Hero
              loaded={loaded}
              onExplore={() => navigate("work")}
              onOpenPalette={() => setPaletteOpen(true)}
            />
            <Work onOpen={openProject} />
            <Capabilities />
            <TechEcosystem onSelectTech={handleSelectTech} />
            <About />
            <Archive
              onOpen={openProject}
              searchQuery={archiveSearch}
              onSearchChange={setArchiveSearch}
            />
            <Contact onOpenResume={openResume} />
          </>
        )}
      </main>
    </div>
  );
}
