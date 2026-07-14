"use client";

import { useEffect, useState } from "react";

const items = [
  { id: "hero", label: "Focus", shortLabel: "Focus", icon: FocusIcon },
  { id: "experience", label: "Story", shortLabel: "Story", icon: StoryIcon },
  { id: "reader", label: "Deep", shortLabel: "Deep", icon: DeepIcon },
  { id: "library", label: "Library", shortLabel: "Library", icon: LibraryIcon },
  { id: "outcome", label: "Return", shortLabel: "Return", icon: ReturnIcon },
];

export function FloatingRail() {
  const [activeId, setActiveId] = useState(items[0].id);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    if (!sections.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -35% 0px",
        threshold: [0.2, 0.45, 0.7],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`pointer-events-none fixed right-3 top-1/2 z-50 flex -translate-y-1/2 justify-end transition-all duration-500 md:right-5 ${
        activeId === "hero" ? "translate-x-6 -translate-y-1/2 opacity-0" : "translate-x-0 -translate-y-1/2 opacity-100"
      }`}
    >
      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          aria-label={isCollapsed ? "Open navigation rail" : "Collapse navigation rail"}
          onClick={() => setIsCollapsed((value) => !value)}
          className="glass-panel flex h-11 w-11 items-center justify-center rounded-full text-on-surface-variant transition-all duration-500 hover:text-on-surface"
        >
          <span
            className={`transition-transform duration-500 ${isCollapsed ? "rotate-180" : ""}`}
          >
            <CollapseIcon />
          </span>
        </button>

        <nav
          aria-label="Primary"
          className={`glass-panel overflow-hidden rounded-[1.75rem] transition-all duration-500 ${
            isCollapsed
              ? "max-h-0 max-w-0 border-transparent px-0 py-0 opacity-0"
              : "max-h-[30rem] max-w-[7rem] px-2 py-2 opacity-100 md:px-3"
          }`}
        >
          <div className="flex flex-col gap-1">
            {items.map((item) => {
              const isActive = item.id === activeId;
              const Icon = item.icon;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`group relative flex min-w-[4.2rem] flex-col items-center rounded-[1.15rem] px-2 py-2 text-center transition-all duration-500 max-[380px]:min-w-[3.8rem] max-[380px]:px-1.5 md:min-w-[5.2rem] md:px-3 ${
                    isActive
                      ? "bg-primary/10 text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
                      : "text-on-surface-variant hover:bg-white/40 hover:text-on-surface"
                  }`}
                >
                  <div
                    className={`mb-1.5 flex h-8 w-8 items-center justify-center rounded-full transition-all duration-500 ${
                      isActive
                        ? "bg-white/72 text-primary shadow-[0_16px_26px_-18px_rgba(48,51,47,0.35)]"
                        : "bg-white/36 text-on-surface-variant group-hover:bg-white/55"
                    }`}
                  >
                    <Icon />
                  </div>
                  <span
                    className={`mb-1 h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                      isActive ? "bg-tertiary shadow-[0_0_18px_rgba(73,101,83,0.45)]" : "bg-outline-variant/60"
                    }`}
                  />
                  <span className="text-[0.6rem] font-medium uppercase tracking-[0.22em] max-[380px]:text-[0.54rem] md:hidden">
                    {item.shortLabel}
                  </span>
                  <span className="hidden text-[0.68rem] font-medium uppercase tracking-[0.22em] md:block">
                    {item.label}
                  </span>
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

function CollapseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

function FocusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2v3" />
      <path d="M12 19v3" />
      <path d="M2 12h3" />
      <path d="M19 12h3" />
    </svg>
  );
}

function StoryIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M5 4.5A2.5 2.5 0 0 1 7.5 2H19v18H7.5A2.5 2.5 0 0 0 5 22z" />
      <path d="M8.5 7H15" />
      <path d="M8.5 11H15" />
    </svg>
  );
}

function DeepIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 3l7 4-7 4-7-4 7-4z" />
      <path d="M5 12l7 4 7-4" />
      <path d="M5 17l7 4 7-4" />
    </svg>
  );
}

function LibraryIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 0 4 23z" />
      <path d="M8 7h8" />
      <path d="M8 11h6" />
      <path d="M8 15h8" />
    </svg>
  );
}

function ReturnIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M9 6L3 12l6 6" />
      <path d="M21 12H4" />
    </svg>
  );
}
