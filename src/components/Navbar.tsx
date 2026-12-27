"use client";

import { useEffect, useRef, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { useT } from "@/context/LanguageContext";
import { NAV_LINKS, RESUME_LABEL, UI_LABELS } from "@/data/content";
import { SITE } from "@/data/site";
import { EASE } from "@/lib/motion";
import LanguageToggle from "./LanguageToggle";

export default function Navbar() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [dark, setDark] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Is the bar currently over a dark section?
      const over = Array.from(document.querySelectorAll<HTMLElement>("[data-dark]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 32 && r.bottom >= 32;
      });
      setDark(over);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Underline the link of the section currently in view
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
    // Nothing is "active" while the hero is in view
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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        open
          ? "bg-paper text-ink"
          : dark
            ? "bg-ink/80 text-paper backdrop-blur-md"
            : scrolled
              ? "bg-paper/85 backdrop-blur-md"
              : ""
      } ${
        scrolled && !open
          ? dark
            ? "border-b border-nightline"
            : "border-b border-line/70"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-[88rem] items-center justify-between px-6 md:px-10"
      >
        <a href="#home" className="font-serif text-2xl italic leading-none tracking-tight">
          {SITE.shortName}
          <span className="text-accent">.</span>
          <span className="sr-only"> — {SITE.name}</span>
        </a>

        <div className="flex items-center gap-8">
          <ul className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`relative py-1 text-sm transition-colors duration-300 ease-editorial after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left ${dark && !open ? "after:bg-paper hover:text-paper" : "after:bg-ink hover:text-ink"} after:transition-transform after:duration-300 ${
                    active === link.id
                      ? `${dark && !open ? "text-paper" : "text-ink"} after:scale-x-0`
                      : `${dark && !open ? "text-sand" : "text-muted"} after:scale-x-0 hover:after:scale-x-100`
                  }`}
                >
                  {t(link.label)}
                  {active === link.id &&
                    (reduceMotion ? (
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-px ${dark && !open ? "bg-paper" : "bg-ink"}`}
                      />
                    ) : (
                      <m.span
                        aria-hidden="true"
                        layoutId="active-section-underline"
                        transition={{ duration: 0.38, ease: EASE }}
                        className={`absolute inset-x-0 -bottom-0.5 h-px ${dark && !open ? "bg-paper" : "bg-ink"}`}
                      />
                    ))}
                </a>
              </li>
            ))}
          </ul>

          {SITE.resumeUrl && (
            <a
              href={SITE.resumeUrl}
              download
              className={`hidden whitespace-nowrap rounded-full border px-4 py-1.5 text-sm transition-colors md:inline-block ${
                dark && !open
                  ? "border-paper hover:bg-paper hover:text-ink"
                  : "border-ink hover:bg-ink hover:text-paper"
              }`}
            >
              {t(RESUME_LABEL)} <span aria-hidden="true">↓</span>
            </a>
          )}

          <LanguageToggle dark={dark && !open} />

          <button
            type="button"
            className="-mr-2 p-2 text-sm md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t(UI_LABELS.close) : t(UI_LABELS.menu)}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-6 pb-6 pt-2 md:hidden">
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