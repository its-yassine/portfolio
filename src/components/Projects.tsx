"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/context/LanguageContext";
import { PROJECTS, PROJECTS_UI, type Project } from "@/data/content";
import { SITE } from "@/data/site";
import BrowserMockup from "./BrowserMockup";
import Magnetic from "./Magnetic";
import Reveal, { RevealHeading } from "./Reveal";

/*
 * Dark section. On large screens each project is a panel that sticks near the
 * top while the next one slides over it, so the three apps read as a stack of
 * cards. On smaller screens the panels simply follow each other.
 */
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

  // Stacking: a card shrinks slightly while the next card slides over it (large screens only)
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-card]"));
    let raf = 0;
    const update = () => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        // Where this card sticks, and how far the next card has come up to it
        const stickTop = (5.5 + i * 1.1) * rem;
        const gap = next.getBoundingClientRect().top - stickTop;
        const covered = Math.min(1, Math.max(0, 1 - gap / (rem * 20)));
        card.style.transform = `scale(${(1 - 0.06 * covered).toFixed(4)})`;
      });
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="scroll-mt-16 py-28 text-ink md:py-40"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <Reveal>
          <p className="eyebrow !text-sand">01 — {t(PROJECTS_UI.label)}</p>
        </Reveal>
        <h2 className="mt-6 max-w-5xl font-serif text-[clamp(3rem,8vw,8rem)] leading-[0.93] tracking-[-0.02em]">
          <RevealHeading>
            {t(PROJECTS_UI.title.pre)}
            <em className="text-glow">{t(PROJECTS_UI.title.em)}</em>
          </RevealHeading>
        </h2>

        <div className="mt-16 md:mt-24">
          {PROJECTS.map((p, i) => (
            <ProjectPanel
              key={p.name}
              project={p}
              index={i}
              total={PROJECTS.length}
              cursorText={t(PROJECTS_UI.cursor)}
            />
          ))}
        </div>

        <p className="mt-20 border-t border-line pt-6 text-sm text-sand">
          {t(PROJECTS_UI.cliPre)}
          <a
            href={SITE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-sand/50 underline-offset-[5px] transition-colors hover:text-ink hover:decoration-ink"
          >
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

function ProjectPanel({
  project,
  index,
  total,
  cursorText,
}: {
  project: Project;
  index: number;
  total: number;
  cursorText: string;
}) {
  const t = useT();
  const host = new URL(project.liveUrl).host;
  const newTab = t(PROJECTS_UI.newTab);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(false);
  const articleRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLAnchorElement>(null);
  const canTilt = useRef(false);
  const flip = index % 2 === 1;

  useEffect(() => {
    canTilt.current =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const el = articleRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.55 });
    io.observe(el);
    return () => io.disconnect();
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

  const nameHead = project.name.slice(0, project.name.lastIndexOf(" ") + 1);
  const nameTail = project.name.slice(project.name.lastIndexOf(" ") + 1);

  return (
    <article
      ref={articleRef}
      data-stack-card
      className="group relative mb-8 rounded-[32px] border border-line bg-card p-6 origin-top sm:p-8 md:mb-12 md:rounded-[40px] lg:sticky lg:p-10"
      style={{ top: `calc(5.5rem + ${index * 1.1}rem)` }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        resetTilt();
      }}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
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
          className={`tilt-card block min-w-0 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
          style={{
            transform:
              "perspective(1400px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) scale(var(--s, 1))",
            transition: "transform 0.4s cubic-bezier(0.2, 0.7, 0.1, 1)",
          }}
        >
          <BrowserMockup
            kind={project.mockup}
            host={host}
            screenshot={project.screenshot}
            active={hover || inView}
          />
        </a>

        {/* Text */}
        <div className={`min-w-0 lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
          <div className="flex items-center gap-4 font-mono text-xs text-sand">
            <span>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-10 bg-nightline transition-all duration-500 group-hover:w-16 group-hover:bg-glow"
            />
            <span className="flex items-center gap-2">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-glow" />
              {t(project.kind === "api" ? PROJECTS_UI.liveApi : PROJECTS_UI.live)}
            </span>
          </div>

          <h3 className="mt-5 font-serif text-[clamp(2.8rem,5vw,5rem)] leading-[1] tracking-[-0.015em]">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-[font-style] group-hover:italic"
            >
              {nameHead}
              <span className="whitespace-nowrap">
                {nameTail}
                <span aria-hidden="true" className="nudge ml-2 text-glow">
                  ↗
                </span>
              </span>
              <span className="sr-only"> {newTab}</span>
            </a>
          </h3>

          <p className="mt-5 text-[15px] leading-relaxed text-ink/85 md:text-base">
            {t(project.summary)}
          </p>

          <ul className="mt-5 space-y-2 text-sm text-sand">
            {project.points.map((pt, i) => (
              <li key={i} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-sand/60" />
                {t(pt)}
              </li>
            ))}
          </ul>

          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-sand">
            {project.stack.join(" / ")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Magnetic>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill whitespace-nowrap border border-line bg-card/60 text-ink backdrop-blur-md hover:border-glow hover:bg-card"
              >
                {t(project.kind === "api" ? PROJECTS_UI.docsApi : PROJECTS_UI.launch)} <span aria-hidden="true">↗</span>
                <span className="sr-only">
                  : {project.name} {newTab}
                </span>
              </a>
            </Magnetic>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm underline decoration-sand/50 underline-offset-[5px] transition-colors hover:text-glow hover:decoration-glow"
            >
              {t(PROJECTS_UI.source)} ↗
              <span className="sr-only">
                : {project.name} {newTab}
              </span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
