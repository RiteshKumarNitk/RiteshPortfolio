import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "../data/projects.js";
import { ArrowRight, Close } from "./icons.jsx";

const EMAIL = "riteshkumar.nitk21@gmail.com";

export default function CommandPalette({
  open,
  onClose,
  onOpenProject,
  onNavigate,
  onOpenResume,
}) {
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIdx(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();

    const quickActions = [
      {
        kind: "action",
        id: "act-work",
        title: "Explore Selected Work",
        subtitle: "Jump to featured Enterprise & GitHub projects",
        badge: "SECTION",
        run: () => onNavigate("work"),
      },
      {
        kind: "action",
        id: "act-archive",
        title: `Browse All ${projects.length} Projects`,
        subtitle: "Filter & search Enterprise JDA, GitHub, Games & Private repos",
        badge: "ARCHIVE",
        run: () => onNavigate("archive"),
      },
      {
        kind: "action",
        id: "act-resume",
        title: "Open Printable Resume",
        subtitle: "View & save PDF — 4.5+ yrs @ E Connect / NITK MCA",
        badge: "RESUME",
        run: () => onOpenResume(),
      },
      {
        kind: "action",
        id: "act-email",
        title: copiedEmail ? "Email Copied to Clipboard ✓" : `Copy Email (${EMAIL})`,
        subtitle: "Copy direct contact email address",
        badge: "CONTACT",
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(EMAIL);
            setCopiedEmail(true);
            setTimeout(() => setCopiedEmail(false), 1800);
          } catch {
            window.location.href = `mailto:${EMAIL}`;
          }
        },
      },
    ];

    const projectItems = projects.map((p) => ({
      kind: "project",
      id: p.id,
      title: `${p.index} · ${p.title}`,
      subtitle: `${p.type} — ${(p.stack || []).join(", ")}`,
      badge:
        p.category === "games"
          ? "GAME"
          : p.visibility === "private"
            ? "PRIVATE"
            : p.source === "github"
              ? "GITHUB"
              : "JDA",
      searchText: `${p.title} ${p.type} ${p.description} ${(p.stack || []).join(" ")} ${p.source}`.toLowerCase(),
      run: () => onOpenProject(p.id),
    }));

    if (!q) {
      const featuredIds = new Set(projects.filter((p) => p.featured).map((p) => p.id));
      return [...projectItems.filter((item) => featuredIds.has(item.id)), ...quickActions];
    }

    const matchedProjects = projectItems.filter((item) => item.searchText.includes(q));
    const matchedActions = quickActions.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q),
    );
    return [...matchedProjects, ...matchedActions];
  }, [query, copiedEmail, onNavigate, onOpenProject, onOpenResume]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIdx((i) => (items.length ? (i + 1) % items.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIdx((i) => (items.length ? (i - 1 + items.length) % items.length : 0));
      } else if (e.key === "Enter" && items[activeIdx]) {
        e.preventDefault();
        const chosen = items[activeIdx];
        chosen.run();
        if (!chosen.keepOpen) onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items, activeIdx, onClose]);

  if (!open) return null;

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick project & navigation launcher"
      onClick={onClose}
    >
      <div className="cmd" onClick={(e) => e.stopPropagation()}>
        <div className="cmd__head">
          <input
            ref={inputRef}
            type="search"
            className="cmd__input"
            placeholder="Jump to a project (Samadhan, Bikie, GIS, Flutter) or action..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search projects and commands"
          />
          <button
            type="button"
            className="cmd__close"
            onClick={onClose}
            aria-label="Close quick launcher"
          >
            <Close size={16} />
          </button>
        </div>

        <div className="cmd__list" role="listbox">
          {items.length === 0 ? (
            <p className="cmd__empty">No matching projects or commands for "{query}".</p>
          ) : (
            items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIdx}
                className={`cmd__item ${idx === activeIdx ? "is-active" : ""}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  item.run();
                  if (!item.keepOpen) onClose();
                }}
              >
                <div className="cmd__item-text">
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
                <div className="cmd__item-right">
                  <span
                    className={`cmd__badge ${
                      item.badge === "GITHUB" ? "cmd__badge--gh" : ""
                    }`}
                  >
                    {item.badge}
                  </span>
                  <ArrowRight size={14} />
                </div>
              </button>
            ))
          )}
        </div>

        <div className="cmd__foot" aria-hidden="true">
          <span>↑↓ NAVIGATE</span>
          <span>↵ OPEN</span>
          <span>ESC CLOSE</span>
        </div>
      </div>
    </div>
  );
}
