"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/context/LanguageContext";
import { PROJECTS, PROJECTS_UI, type Project } from "@/data/content";
import { SITE } from "@/data/site";
import BrowserMockup from "./BrowserMockup";
import Reveal, { RevealHeading } from "./Reveal";

/*
 * Each project gets its own composition:
 *  0  large preview on the left, narrow text on the right
 *  1  text on the left, preview running off the right edge of the screen
 *  2  very wide preview, text panel overlapping its lower right corner
 */
const BLEED = "lg:-mr-[calc(max(0px,(100vw_-_88rem)/2)_+_2.5rem)]";
const LAYOUTS = [
  {
    preview: "lg:col-span-8",
    text: "lg:col-span-4",
    panel: "",
  },
  {
    preview: `lg:col-span-8 lg:col-start-5 lg:row-start-1 ${BLEED}`,
    text: "lg:col-span-4 lg:col-start-1 lg:row-start-1",
    panel: "",
  },
  {
    preview: "lg:col-span-10",
    text: "lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:-mt-24",
    panel: "lg:border lg:border-line lg:bg-paper lg:p-9",
  },
];

export default function Projects() {
  const t = useT();
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  // A small "Open app" label follows the mouse over previews (mouse devices only)
  useEffect(() => {
    const root = sectionRef.current;
    const label = labelRef.current;
    if (!root || !label) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, visible = false;
    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      label.style.transform = `translate3d(${x}px, ${y}px, 0) translate(18px, 18px)`;
      raf = requestAnimationFrame(loop);
    };
    const enter = (e: Event) => {
      const el = e.currentTarget as HTMLElement;
      const pe = e as PointerEvent;
      label.textContent = el.dataset.cursor ?? "";
      x = tx = pe.clientX;
      y = ty = pe.clientY;
      label.style.opacity = "1";
      if (!visible) {
        visible = true;
        raf = requestAnimationFrame(loop);
      }
    };
    const move = (e: Event) => {
      const pe = e as PointerEvent;
      tx = pe.clientX;
      ty = pe.clientY;
    };
    const leave = () => {
      visible = false;
      label.style.opacity = "0";
      cancelAnimationFrame(raf);
    };

    const targets = root.querySelectorAll<HTMLElement>("[data-cursor]");
    targets.forEach((el) => {
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
    });
    return () => {
      targets.forEach((el) => {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="scroll-mt-16 overflow-x-clip border-t border-line py-28 md:py-44"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow">01 — {t(PROJECTS_UI.label)}</p>
        </Reveal>
        <h2 className="mt-6 max-w-4xl font-serif text-[clamp(3rem,7.4vw,7rem)] leading-[0.95] tracking-[-0.02em]">
          <RevealHeading>
            {t(PROJECTS_UI.title.pre)}
            <em>{t(PROJECTS_UI.title.em)}</em>
          </RevealHeading>
        </h2>

        <div className="mt-20 space-y-28 md:mt-32 md:space-y-48">
          {PROJECTS.map((p, i) => (
            <ProjectRow
              key={p.name}
              project={p}
              index={i}
              layout={LAYOUTS[i % LAYOUTS.length]}
              cursorText={t(PROJECTS_UI.cursor)}
            />
          ))}
        </div>

        <p className="mt-28 border-t border-line pt-6 text-sm text-muted">
          {t(PROJECTS_UI.cliPre)}
          <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" className="link text-ink">
            {t(PROJECTS_UI.cliLink)}
          </a>
        </p>
      </div>

      {/* Cursor label, decorative */}
      <div
        ref={labelRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[110] rounded-full bg-ink px-3.5 py-1.5 text-xs text-paper opacity-0 transition-opacity duration-200"
      />
    </section>
  );
}

function ProjectRow({
  project,
  index,
  layout,
  cursorText,
}: {
  project: Project;
  index: number;
  layout: (typeof LAYOUTS)[number];
  cursorText: string;
}) {
  const t = useT();
  const host = new URL(project.liveUrl).host;
  const newTab = t(PROJECTS_UI.newTab);
  const [active, setActive] = useState(false);
  const previewRef = useRef<HTMLAnchorElement>(null);
  const canTilt = useRef(false);

  useEffect(() => {
    canTilt.current =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Slight 3D tilt that follows the pointer
  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = previewRef.current;
    if (!el || !canTilt.current || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(px * 4).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(py * -3).toFixed(2)}deg`);
  };
  const resetTilt = () => {
    previewRef.current?.style.setProperty("--ry", "0deg");
    previewRef.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <Reveal>
      <article
        className="group grid items-start gap-8 md:gap-14 lg:grid-cols-12"
        onPointerEnter={(e) => e.pointerType === "mouse" && setActive(true)}
        onPointerLeave={() => {
          setActive(false);
          resetTilt();
        }}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
      >
        {/* Preview: also a link to the live app for mouse users */}
        <a
          ref={previewRef}
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          data-cursor={cursorText}
          onPointerMove={onMove}
          className={`block lg:row-start-1 ${layout.preview}`}
          style={{
            transform: "perspective(1400px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
            transition: "transform 0.4s cubic-bezier(0.2, 0.7, 0.1, 1)",
          }}
        >
          <BrowserMockup
            kind={project.mockup}
            host={host}
            screenshot={project.screenshot}
            active={active}
          />
        </a>

        {/* Text */}
        <div className={`relative z-10 self-center ${layout.text} ${layout.panel}`}>
          <div className="flex items-center gap-4 font-mono text-xs text-muted">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-10 bg-line transition-all duration-500 group-hover:w-16 group-hover:bg-accent" />
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              {t(PROJECTS_UI.live)}
            </span>
          </div>

          <h3 className="mt-5 font-serif text-[clamp(2.4rem,4.2vw,4.25rem)] leading-[1] tracking-[-0.015em]">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-[font-style] group-hover:italic"
            >
              {project.name.slice(0, project.name.lastIndexOf(" ") + 1)}
              <span className="whitespace-nowrap">
                {project.name.slice(project.name.lastIndexOf(" ") + 1)}
                <span
                  aria-hidden="true"
                  className="ml-2 inline-block text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </span>
              <span className="sr-only"> {newTab}</span>
            </a>
          </h3>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/80 md:text-base">
            {t(project.summary)}
          </p>

          <ul className="mt-6 space-y-2 text-sm text-muted">
            {project.points.map((pt, i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-muted/60" />
                {t(pt)}
              </li>
            ))}
          </ul>

          <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            {project.stack.join(" / ")}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pill bg-ink text-paper hover:bg-accent"
            >
              {t(PROJECTS_UI.launch)} <span aria-hidden="true">↗</span>
              <span className="sr-only">
                : {project.name} {newTab}
              </span>
            </a>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="link text-sm">
              {t(PROJECTS_UI.source)} ↗
              <span className="sr-only">
                : {project.name} {newTab}
              </span>
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
