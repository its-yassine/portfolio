"use client";

import { useState, type PointerEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useT } from "@/context/LanguageContext";
import { PROJECTS, PROJECTS_UI } from "@/data/content";
import { SITE } from "@/data/site";
import BrowserMockup from "./BrowserMockup";

const EASE = [0.22, 1, 0.36, 1] as const;
const TILT = 5; // degrees, hard cap for the pointer tilt

/**
 * Preview frame that tilts toward the pointer (capped at ±TILT degrees).
 * Tilt and sheen are off for touch input and reduced motion.
 */
function TiltPreview({
  href,
  reduce,
  children,
}: {
  href: string;
  reduce: boolean;
  children: ReactNode;
}) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 160, damping: 20, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 160, damping: 20, mass: 0.6 });
  const rotateY = useTransform(sx, [0, 1], [-TILT, TILT]);
  const rotateX = useTransform(sy, [0, 1], [TILT, -TILT]);
  const sheenX = useTransform(sx, (v) => `${v * 100}%`);
  const sheenY = useTransform(sy, (v) => `${v * 100}%`);
  const sheen = useMotionTemplate`radial-gradient(520px circle at ${sheenX} ${sheenY}, rgba(245,244,240,0.14), transparent 55%)`;

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="group relative block min-w-0 rounded-2xl"
    >
      <div style={reduce ? undefined : { transform: "translateZ(30px)" }}>{children}</div>
      {!reduce && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 shadow-[inset_0_0_0_1px_rgba(245,244,240,0.22)] transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: sheen, transform: "translateZ(40px)" }}
        />
      )}
    </motion.a>
  );
}

/**
 * Projects as a stacked accordion. One row is open at a time; the open row shows
 * its text on the left and its live preview on the right. Opening another row
 * closes the previous one in place.
 */
export default function ProjectCarousel() {
  const t = useT();
  const reduce = useReducedMotion() ?? false;
  const [open, setOpen] = useState(0);

  return (
    <section
      id="projects"
      aria-label={t(PROJECTS_UI.label)}
      className="relative scroll-mt-20 overflow-x-clip border-y border-[#2E2E36] bg-[#111114] px-6 py-24 md:px-10 md:py-32"
      style={{ backgroundImage: "radial-gradient(70% 40% at 50% 0%, rgba(255,90,54,0.07), transparent 70%)" }}
    >
      <div className="mx-auto max-w-[90rem]">
        <div className="text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            <span aria-hidden="true" className="mr-3 inline-block h-px w-8 bg-accent align-middle" />
            {t(PROJECTS_UI.label)}
          </p>
          <h2 className="mt-5 font-display text-[clamp(3rem,8vw,7rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.02em]">
            {t(PROJECTS_UI.title.pre)}
            <span className="block font-serif text-[0.9em] italic normal-case tracking-[-0.01em] text-accent">
              {t(PROJECTS_UI.title.em)}
            </span>
          </h2>
        </div>

        <ul className="mx-auto mt-12 flex max-w-6xl flex-col gap-4 md:gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectRow
              key={project.name}
              index={i}
              project={project}
              isOpen={open === i}
              reduce={reduce}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </ul>

        <p className="mt-10 text-center">
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="pill border border-line text-ink hover:border-ink"
          >
            {t(PROJECTS_UI.cliPre)}
            {t(PROJECTS_UI.cliLink)} <span aria-hidden="true">↗</span>
            <span className="sr-only"> {t(PROJECTS_UI.newTab)}</span>
          </a>
        </p>
      </div>
    </section>
  );
}

type Project = (typeof PROJECTS)[number];

function ProjectRow({
  project,
  index,
  isOpen,
  reduce,
  onToggle,
}: {
  project: Project;
  index: number;
  isOpen: boolean;
  reduce: boolean;
  onToggle: () => void;
}) {
  const t = useT();
  const isApi = project.kind === "api";
  const host = new URL(project.liveUrl).host;
  const btnId = `project-btn-${index}`;
  const panelId = `project-panel-${index}`;
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.li
      layout={!reduce}
      transition={{ layout: { duration: reduce ? 0 : 0.6, ease: EASE } }}
      className={`overflow-clip rounded-[18px] border bg-[#1A1A1F] shadow-[0_18px_55px_-42px_rgba(0,0,0,0.9)] transition-colors duration-300 md:rounded-[22px] ${
        isOpen ? "border-[#55545D]" : "border-[#2E2E36] hover:border-[#55545D]"
      }`}
    >
      <h3>
        <button
          id={btnId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left md:px-7 md:py-6"
        >
          <span className="flex min-w-0 items-baseline gap-4">
            <span className="font-mono text-xs text-accent">{number} /</span>
            <span className="truncate font-display text-[clamp(1.5rem,3.2vw,2.6rem)] font-extrabold uppercase leading-none tracking-[-0.01em]">
              {project.name}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#3A3A42] bg-[#151519] text-[#F5F4F0]"
          >
            {isOpen ? "−" : "+"}
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
            className="overflow-hidden"
          >
            <motion.div
              initial={{ y: -10, scale: 0.985 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -6, scale: 0.985 }}
              transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
              className="grid grid-cols-1 gap-8 border-t border-[#2E2E36] px-5 pb-6 pt-6 md:px-7 md:pb-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="max-w-md text-[15px] leading-relaxed text-ink/80 md:text-base">{t(project.summary)}</p>

                <ul className="mt-6 space-y-2 text-sm text-ink/70">
                  {project.points.map((p, i) => (
                    <li key={i} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-accent" />
                      {t(p)}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#C3C0C0]">
                  {project.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill whitespace-nowrap bg-[#F1EFEB] text-[#111114] hover:bg-white"
                  >
                    {t(isApi ? PROJECTS_UI.docsApi : PROJECTS_UI.launch)} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> {t(PROJECTS_UI.newTab)}</span>
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill whitespace-nowrap border border-[#45454D] bg-[#17171B] text-[#F5F4F0] hover:border-[#F5F4F0]"
                  >
                    {t(PROJECTS_UI.source)} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> {t(PROJECTS_UI.newTab)}</span>
                  </a>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7" style={{ perspective: 1200 }}>
                <TiltPreview href={project.liveUrl} reduce={reduce}>
                  <BrowserMockup kind={project.mockup} host={host} screenshot={project.screenshot} active={isOpen} />
                </TiltPreview>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}
