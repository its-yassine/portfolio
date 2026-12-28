"use client";

import { useEffect, useState } from "react";
import { useT } from "@/context/LanguageContext";
import { NAV_LINKS, RESUME_LABEL, UI_LABELS } from "@/data/content";
import { SITE } from "@/data/site";
import LanguageToggle from "./LanguageToggle";

/**
 * Floating glass pill at the top. The link of the section in view gets a
 * highlight; the resume button gets a gradient ring on hover or focus.
 */
export default function Navbar() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the link of the section currently in view
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    // Nothing is highlighted while the hero is in view
    const onScroll = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4">
      <nav
        aria-label="Main"
        className="pointer-events-auto mx-auto flex h-14 max-w-[60rem] items-center justify-between gap-4 rounded-full border border-line bg-card/70 px-4 shadow-[0_8px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl md:px-5"
      >
        <a href="#home" className="font-serif text-2xl italic leading-none tracking-tight">
          {SITE.shortName}
          <span className="text-accent">.</span>
          <span className="sr-only"> — {SITE.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? "true" : undefined}
                className={`inline-block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition-colors duration-300 ${
                  active === link.id ? "bg-line text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {t(link.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          {SITE.resumeUrl && (
            <span className="ring-cta hidden md:inline-block">
              <a
                href={SITE.resumeUrl}
                download
                className="block whitespace-nowrap rounded-full bg-paper px-4 py-1.5 text-sm text-ink"
              >
                {t(RESUME_LABEL)} <span aria-hidden="true">↓</span>
              </a>
            </span>
          )}

          <LanguageToggle />

          <button
            type="button"
            className="-mr-2 whitespace-nowrap p-2 text-sm md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t(UI_LABELS.close) : t(UI_LABELS.menu)}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="pointer-events-auto mx-auto mt-2 max-w-[60rem] rounded-3xl border border-line bg-card/95 px-6 pb-4 pt-2 backdrop-blur-xl md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 font-serif text-3xl"
              >
                {t(link.label)}
              </a>
            </li>
          ))}
          {SITE.resumeUrl && (
            <li>
              <a
                href={SITE.resumeUrl}
                download
                onClick={() => setOpen(false)}
                className="block py-4 font-serif text-3xl"
              >
                {t(RESUME_LABEL)} ↓
              </a>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
