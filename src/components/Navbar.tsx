"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useT } from "@/context/LanguageContext";
import { NAV_LINKS, RESUME_LABEL, UI_LABELS } from "@/data/content";
import { SITE } from "@/data/site";
import LanguageToggle from "./LanguageToggle";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Minimal top bar: brand mark, EN / DE, and a MENU trigger that opens a
 * full-screen overlay with the section links in large display type.
 */
export default function Navbar() {
  const t = useT();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);

  // Escape closes the menu, and the page scroll is locked while it is open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Main"
        className="mx-auto flex h-20 max-w-[90rem] items-center justify-between px-6 md:px-10"
      >
        <a href="#home" className="font-display text-2xl font-extrabold uppercase leading-none tracking-tight">
          {SITE.shortName}
          <span className="text-accent">.</span>
          <span className="sr-only"> {SITE.name}</span>
        </a>

        <div className="flex items-center gap-6">
          <LanguageToggle />
          <button
            type="button"
            className="whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
            aria-expanded={open}
            aria-controls="menu-overlay"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t(UI_LABELS.close) : t(UI_LABELS.menu)}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-overlay"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-paper/[0.97] px-6 md:px-10"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.08 + i * 0.05, ease: EASE }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 font-display text-[clamp(3rem,9vw,7rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.01em] transition-colors hover:text-accent"
                  >
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    {t(link.label)}
                  </a>
                </motion.li>
              ))}
            </ul>
            {SITE.resumeUrl && (
              <a
                href={SITE.resumeUrl}
                download
                onClick={() => setOpen(false)}
                className="mt-10 w-fit whitespace-nowrap rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-ink"
              >
                {t(RESUME_LABEL)} ↓
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
