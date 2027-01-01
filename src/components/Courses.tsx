"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  type TargetAndTransition,
} from "framer-motion";
import { useT } from "@/context/LanguageContext";
import { COURSES, COURSES_UI, UI_LABELS, type Course } from "@/data/content";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const LIFT: TargetAndTransition = {
  y: -6,
  scale: 1.01,
  transition: { type: "spring", stiffness: 300, damping: 22, mass: 0.6 },
};
const PRESS: TargetAndTransition = {
  scale: 0.98,
  transition: { type: "spring", stiffness: 520, damping: 30 },
};

/** Distance from one card's snap position to the next: card width plus the gap. */
function stepSize(rail: HTMLElement) {
  const card = rail.querySelector<HTMLElement>("[data-course-card]");
  if (!card) return rail.clientWidth;
  const gap = parseFloat(getComputedStyle(rail).columnGap || "0");
  return card.offsetWidth + (Number.isFinite(gap) ? gap : 0);
}

/**
 * Courses as a horizontal snap rail of frosted cards, so the section keeps
 * its height however many certificates are added to COURSES in content.ts.
 */
export default function Courses() {
  const t = useT();
  const reduceMotion = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [edges, setEdges] = useState({ start: false, end: false });
  const [bar, setBar] = useState({ width: 100, left: 0 });
  const total = COURSES.length;

  const sync = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const step = stepSize(el);
    const atEnd = max > 2 && el.scrollLeft >= max - 2;
    setIndex(atEnd ? total - 1 : step > 0 ? Math.min(total - 1, Math.max(0, Math.round(el.scrollLeft / step))) : 0);
    setEdges({ start: el.scrollLeft > 2, end: max > 2 && el.scrollLeft < max - 2 });
    const visible = el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1;
    setBar({ width: visible * 100, left: max > 0 ? (el.scrollLeft / max) * (100 - visible * 100) : 0 });
  }, [total]);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    sync();
    el.addEventListener("scroll", schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", schedule);
      observer.disconnect();
    };
  }, [sync]);

  const scrollByCard = useCallback(
    (direction: -1 | 1) => {
      const el = railRef.current;
      if (!el) return;
      el.scrollBy({ left: direction * stepSize(el), behavior: reduceMotion ? "auto" : "smooth" });
    },
    [reduceMotion]
  );

  // A vertical mouse wheel pages the rail sideways while it still has room; at
  // either end the page scrolls on as usual. Trackpads scroll natively.
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    let accumulated = 0;
    let resetTimer = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      if ((event.deltaY < 0 && el.scrollLeft <= 0) || (event.deltaY > 0 && el.scrollLeft >= max - 1)) return;
      event.preventDefault();
      accumulated += event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        accumulated = 0;
      }, 200);
      // One wheel notch (or a short run of them) moves exactly one card,
      // because the mandatory snap would otherwise pull a partial move back.
      if (Math.abs(accumulated) >= 50) {
        scrollByCard(accumulated > 0 ? 1 : -1);
        accumulated = 0;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(resetTimer);
    };
  }, [scrollByCard]);

  const counter = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <section id="courses" className="scroll-mt-16 overflow-hidden border-t border-line bg-[#E7DFD0] py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="eyebrow">04 — {t(COURSES_UI.label)}</p>

          <div className="flex items-center justify-end gap-4">
            <p aria-hidden="true" className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-muted">
              {counter}
            </p>
            <div className="flex gap-2">
              <RailButton label={t(COURSES_UI.prev)} direction="left" disabled={!edges.start} onClick={() => scrollByCard(-1)} />
              <RailButton label={t(COURSES_UI.next)} direction="right" disabled={!edges.end} onClick={() => scrollByCard(1)} />
            </div>
          </div>
        </div>
      </div>

      <div className="relative mt-8 md:mt-10">
        <div
          ref={railRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={t(COURSES_UI.rail)}
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              scrollByCard(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              scrollByCard(1);
            }
          }}
          className="course-rail no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain py-5"
        >
          {COURSES.map((course, i) => (
            <CourseCard
              key={course.title}
              course={course}
              number={String(i + 1).padStart(2, "0")}
              index={i}
              reduceMotion={!!reduceMotion}
            />
          ))}
        </div>

        {/* Edge fades that signal more cards on either side */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#E7DFD0] to-transparent transition-opacity duration-300 md:w-20 ${
            edges.start ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-[#E7DFD0] to-transparent transition-opacity duration-300 md:w-20 ${
            edges.end ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <div className="mx-auto mt-3 max-w-6xl px-6 md:px-10">
        <div aria-hidden="true" className="relative h-0.5 w-full overflow-hidden rounded-full bg-ink/10">
          <div
            className="absolute inset-y-0 rounded-full bg-ink/60"
            style={{ width: `${bar.width}%`, left: `${bar.left}%` }}
          />
        </div>
        <p className="mt-6 text-sm text-muted">{t(COURSES_UI.note)}</p>
      </div>
    </section>
  );
}

function RailButton({
  label,
  direction,
  disabled,
  onClick,
}: {
  label: string;
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-11 w-11 place-items-center rounded-full border border-ink/25 text-ink transition-colors duration-300 ease-out hover:border-ink hover:bg-ink hover:text-paper disabled:border-ink/15 disabled:text-ink/25 disabled:hover:bg-transparent disabled:hover:text-ink/25"
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {direction === "left" ? (
          <>
            <path d="M19 12H5" />
            <path d="m12 19-7-7 7-7" />
          </>
        ) : (
          <>
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </>
        )}
      </svg>
    </button>
  );
}

/** One course card. Date, link and certificate image only show when set in content.ts. */
function CourseCard({
  course,
  number,
  index,
  reduceMotion,
}: {
  course: Course;
  number: string;
  index: number;
  reduceMotion: boolean;
}) {
  const t = useT();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${pointerX}px ${pointerY}px, rgba(143, 196, 179, 0.4), rgba(143, 196, 179, 0) 70%)`;

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.75, delay: Math.min(index, 4) * 0.08, ease: EASE }}
      className="flex w-[min(320px,calc(100vw-5rem))] shrink-0 snap-start sm:w-[360px]"
    >
      <motion.article
        data-course-card
        whileHover={reduceMotion ? undefined : LIFT}
        whileTap={reduceMotion ? undefined : PRESS}
        onPointerMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          pointerX.set(event.clientX - rect.left);
          pointerY.set(event.clientY - rect.top);
        }}
        className="course-card group relative flex min-h-[21rem] w-full flex-col overflow-hidden rounded-3xl border border-ink/10 p-6 backdrop-blur-xl transition-shadow duration-500 hover:shadow-[0_30px_60px_-32px_rgba(20,18,15,0.5)] sm:p-8"
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: spotlight }}
        />

        <div className="relative flex items-center justify-between gap-3">
          <span aria-hidden="true" className="font-mono text-xs tabular-nums tracking-[0.16em] text-accent">
            {number}
          </span>
          <span className="min-w-0 truncate rounded-full border border-ink/10 bg-paper/70 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
            {course.provider ?? course.institution}
          </span>
        </div>

        <h3 className="relative mt-8 text-pretty font-display text-[1.5rem] leading-[1.15] tracking-[-0.035em] sm:text-[1.65rem]">
          {course.title}
        </h3>

        {course.date && (
          <p className="relative mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{course.date}</p>
        )}

        {course.image && (
          <details className="relative mt-4 text-sm text-muted">
            <summary className="cursor-pointer underline underline-offset-4">{t(COURSES_UI.show)}</summary>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={course.image} alt={course.title} loading="lazy" className="mt-4 w-full rounded-xl" />
          </details>
        )}

        {course.url && (
          <a
            href={course.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 self-start rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-accent group-hover:bg-accent"
          >
            {t(COURSES_UI.verify)}
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-within:-translate-y-0.5 group-focus-within:translate-x-0.5"
            >
              ↗
            </span>
            <span className="sr-only">
              {" "}
              {course.title} {t(UI_LABELS.newTab)}
            </span>
          </a>
        )}
      </motion.article>
    </motion.div>
  );
}
