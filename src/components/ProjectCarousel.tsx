"use client";

import { useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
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
import { PROJECTS, PROJECTS_UI, UI_LABELS } from "@/data/content";
import { SITE } from "@/data/site";
import BrowserMockup from "./BrowserMockup";

const EASE = [0.22, 1, 0.36, 1] as const;
const TILT = 5; // degrees, hard cap for the pointer tilt

/**
 * Preview frame that tilts toward the pointer (capped at ±TILT degrees).
 * The frame sits at the back, the glass sheen and border highlight sit in front.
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
      className="group relative block min-w-0 rounded-2xl lg:col-span-7"
    >
      <div style={reduce ? undefined : { transform: "translateZ(30px)" }}>
        {children}
      </div>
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
 * Full-width project slideshow. Arrows, dots and the arrow keys change slide.
 * Slides turn in 3D as they change; the preview tilts toward the pointer.
 */
export default function ProjectCarousel() {
  const t = useT();
  const reduce = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const total = PROJECTS.length;
  const project = PROJECTS[index];
  const isApi = project.kind === "api";
  const host = new URL(project.liveUrl).host;

  const go = (n: number) => {
    const target = (n + total) % total;
    // Shortest way round the loop decides which side the slide comes from
    const forward = (target - index + total) % total <= total / 2;
    setDir(forward ? 1 : -1);
    setIndex(target);
  };

  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  // Slides turn about the Y axis and scale in from the side they move toward.
  // No filter here: a CSS filter would flatten the 3D stacking.
  const variants = {
    enter: (d: number) => ({
      x: reduce ? 0 : d * 56,
      rotateY: reduce ? 0 : d * -14,
      scale: reduce ? 1 : 0.96,
      opacity: 0,
    }),
    center: { x: 0, rotateY: 0, scale: 1, opacity: 1 },
    exit: (d: number) => ({
      x: reduce ? 0 : d * -56,
      rotateY: reduce ? 0 : d * 14,
      scale: reduce ? 1 : 0.96,
      opacity: 0,
    }),
  };

  const btn =
    "grid h-11 w-11 place-items-center rounded-full border border-line bg-paper/70 text-ink backdrop-blur transition-colors hover:border-ink";

  return (
    <section
      id="projects"
      aria-roledescription="carousel"
      aria-label={t(PROJECTS_UI.label)}
      onKeyDown={onKey}
      className="scroll-mt-20 overflow-x-clip px-6 py-24 md:px-10 md:py-32"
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

        {/* overflow-clip (not hidden) so the 3D children are not flattened */}
        <div
          className="relative mt-12 overflow-clip rounded-[32px] border border-line bg-card md:rounded-[40px]"
          style={{ perspective: 1200 }}
        >
          {/* Outlined background numeral, decorative */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 -top-8 select-none font-display text-[clamp(10rem,30vw,26rem)] font-extrabold leading-none text-transparent"
            style={{ WebkitTextStroke: "1px rgba(245,244,240,0.14)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={project.name}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduce ? 0 : 0.8, ease: EASE }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14"
            >
              {/* Text, sitting slightly forward of the card */}
              <div
                className="flex flex-col justify-end lg:col-span-5"
                style={reduce ? undefined : { transform: "translateZ(12px)" }}
              >
                <p className="font-mono text-xs text-muted [font-variant-numeric:tabular-nums_slashed-zero]">
                  {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  <span className="mx-3 text-line">|</span>
                  {t(isApi ? PROJECTS_UI.liveApi : PROJECTS_UI.live)}
                </p>
                <h3 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.25rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.015em]">
                  {project.name}
                </h3>
                <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/80 md:text-base">
                  {t(project.summary)}
                </p>

                <ul className="mt-6 space-y-2 text-sm text-ink/70">
                  {project.points.map((p, i) => (
                    <li key={i} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-px w-4 shrink-0 bg-accent" />
                      {t(p)}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  {project.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </p>

                {/* Links on every slide */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill whitespace-nowrap bg-ink text-paper hover:bg-muted"
                  >
                    {t(isApi ? PROJECTS_UI.docsApi : PROJECTS_UI.launch)} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> {t(PROJECTS_UI.newTab)}</span>
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill whitespace-nowrap border border-line text-ink hover:border-ink"
                  >
                    {t(PROJECTS_UI.source)} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> {t(PROJECTS_UI.newTab)}</span>
                  </a>
                </div>
              </div>

              {/* Preview */}
              <TiltPreview href={project.liveUrl} reduce={reduce}>
                <BrowserMockup kind={project.mockup} host={host} screenshot={project.screenshot} active />
              </TiltPreview>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="mt-6 flex items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => go(index - 1)} aria-label={t(UI_LABELS.prev)} className={btn}>
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label={t(UI_LABELS.next)} className={btn}>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {PROJECTS.map((p, i) => (
              <button
                key={p.name}
                type="button"
                onClick={() => go(i)}
                aria-label={`${t(UI_LABELS.slide)}: ${p.name}`}
                aria-current={i === index ? "true" : undefined}
                className="grid h-6 w-6 place-items-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ${
                    i === index ? "w-8 bg-ink" : "w-1.5 bg-line hover:bg-muted"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-muted">
          {t(PROJECTS_UI.cliPre)}
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-muted/50 underline-offset-[5px] transition-colors hover:text-ink hover:decoration-ink"
          >
            {t(PROJECTS_UI.cliLink)}
            <span className="sr-only"> {t(PROJECTS_UI.newTab)}</span>
          </a>
        </p>
      </div>
    </section>
  );
}
