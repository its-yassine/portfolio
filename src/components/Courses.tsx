"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
  type TargetAndTransition,
  type Variants,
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

/** Weighted glide used for button, wheel, keyboard and drag-release settling. */
const GLIDE = { type: "spring" as const, stiffness: 270, damping: 33, mass: 0.8 };
const TAP = { type: "spring" as const, stiffness: 520, damping: 30 };

const FLIP: Variants = {
  enter: (direction: number) => ({ y: direction >= 0 ? "115%" : "-115%", opacity: 0 }),
  center: { y: "0%", opacity: 1 },
  exit: (direction: number) => ({ y: direction >= 0 ? "-115%" : "115%", opacity: 0 }),
};

type RailMetrics = {
  step: number;
  cardWidth: number;
  padLeft: number;
  clientWidth: number;
  scrollWidth: number;
  max: number;
  /** Reachable snap rest positions, measured from the cards themselves. */
  targets: number[];
};

const EMPTY_METRICS: RailMetrics = {
  step: 0,
  cardWidth: 0,
  padLeft: 0,
  clientWidth: 0,
  scrollWidth: 0,
  max: 0,
  targets: [],
};

type RailLayout = Pick<RailMetrics, "step" | "cardWidth" | "padLeft" | "clientWidth" | "max">;

const EMPTY_LAYOUT: RailLayout = { step: 0, cardWidth: 0, padLeft: 0, clientWidth: 0, max: 0 };

const twoDigit = (value: number) => String(value).padStart(2, "0");
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Reads card geometry and snap targets from layout, which transforms and scroll do not distort. */
function readMetrics(el: HTMLElement): RailMetrics {
  const styles = getComputedStyle(el);
  const padLeft = parseFloat(styles.paddingLeft) || 0;
  const gap = parseFloat(styles.columnGap || "0") || 0;
  const cards = Array.from(el.children) as HTMLElement[];
  const cardWidth = cards[0]?.offsetWidth ?? 0;
  const clientWidth = el.clientWidth;
  const scrollWidth = el.scrollWidth;
  const max = Math.max(0, scrollWidth - clientWidth);
  const targets: number[] = [];
  for (const card of cards) {
    const position = clamp(card.offsetLeft - padLeft, 0, max);
    if (!targets.length || position - targets[targets.length - 1] > 2) targets.push(position);
  }
  return { step: cardWidth + gap, cardWidth, padLeft, clientWidth, scrollWidth, max, targets };
}

/**
 * Courses as a horizontal snap rail of frosted cards, so the section keeps
 * its height however many certificates are added to COURSES in content.ts.
 */
export default function Courses() {
  const t = useT();
  const reduceMotion = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<RailMetrics>(EMPTY_METRICS);
  const metricsMV = useMotionValue<RailMetrics>(EMPTY_METRICS);
  const [layout, setLayout] = useState<RailLayout>(EMPTY_LAYOUT);

  const driveRef = useRef<AnimationPlaybackControls | null>(null);
  const driveMV = useMotionValue(0);
  const settleTargetRef = useRef<number | null>(null);

  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const [flipDirection, setFlipDirection] = useState<1 | -1>(1);
  const [edges, setEdges] = useState({ start: false, end: false });
  const [dragging, setDragging] = useState(false);
  const total = COURSES.length;

  // The native scroll position feeds the depth curve, progress bar and counter.
  const { scrollXProgress } = useScroll({ container: railRef, axis: "x" });
  const depthProgress = useSpring(scrollXProgress, { stiffness: 420, damping: 44, mass: 0.4, restDelta: 0.0001 });
  const barProgress = useSpring(scrollXProgress, { stiffness: 200, damping: 34, mass: 0.8, restDelta: 0.0005 });

  const visiblePct = useTransform(metricsMV, (metrics) =>
    metrics.scrollWidth > 0 && metrics.clientWidth > 0
      ? Math.min(1, metrics.clientWidth / metrics.scrollWidth) * 100
      : 100
  );
  const visibleSpring = useSpring(visiblePct, { stiffness: 180, damping: 30, restDelta: 0.01 });
  const barWidth = useTransform(visibleSpring, (value) => `${value}%`);
  const barLeft = useTransform([barProgress, visibleSpring], (latest) => {
    const progress = latest[0] as number;
    const visible = latest[1] as number;
    return `${progress * (100 - visible)}%`;
  });

  const sync = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const { step } = metricsRef.current;
    const max = el.scrollWidth - el.clientWidth;
    const atEnd = max > 2 && el.scrollLeft >= max - 2;
    const next = atEnd ? total - 1 : step > 0 ? clamp(Math.round(el.scrollLeft / step), 0, total - 1) : 0;
    if (next !== indexRef.current) {
      setFlipDirection(next > indexRef.current ? 1 : -1);
      indexRef.current = next;
      setIndex(next);
    }
    const start = el.scrollLeft > 2;
    const end = max > 2 && el.scrollLeft < max - 2;
    setEdges((previous) => (previous.start === start && previous.end === end ? previous : { start, end }));
  }, [total]);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    const refresh = () => {
      const metrics = readMetrics(el);
      metricsRef.current = metrics;
      metricsMV.set(metrics);
      setLayout((previous) =>
        previous.step === metrics.step &&
        previous.cardWidth === metrics.cardWidth &&
        previous.padLeft === metrics.padLeft &&
        previous.clientWidth === metrics.clientWidth &&
        previous.max === metrics.max
          ? previous
          : {
              step: metrics.step,
              cardWidth: metrics.cardWidth,
              padLeft: metrics.padLeft,
              clientWidth: metrics.clientWidth,
              max: metrics.max,
            }
      );
    };
    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };
    refresh();
    sync();
    el.addEventListener("scroll", schedule, { passive: true });
    const observer = new ResizeObserver(() => {
      refresh();
      schedule();
    });
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", schedule);
      observer.disconnect();
    };
  }, [metricsMV, sync]);

  useEffect(
    () => () => {
      driveRef.current?.stop();
      driveRef.current = null;
    },
    []
  );

  const stopDrive = useCallback(() => {
    driveRef.current?.stop();
    driveRef.current = null;
    settleTargetRef.current = null;
  }, []);

  /** Springs to a scroll position; native snapping is paused so it cannot tug against the spring. */
  const glideTo = useCallback(
    (target: number, velocity = 0) => {
      const el = railRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      const clamped = clamp(target, 0, max);
      stopDrive();
      settleTargetRef.current = clamped;
      if (reduceMotion) {
        el.style.scrollSnapType = "";
        el.scrollLeft = clamped;
        settleTargetRef.current = null;
        return;
      }
      el.style.scrollSnapType = "none";
      driveMV.set(el.scrollLeft);
      driveRef.current = animate(driveMV, clamped, {
        ...GLIDE,
        velocity: clamp(velocity, -4000, 4000),
        restDelta: 0.5,
        onUpdate: (value) => {
          el.scrollLeft = value;
        },
        onComplete: () => {
          el.scrollLeft = clamped;
          el.style.scrollSnapType = "";
          driveRef.current = null;
          settleTargetRef.current = null;
        },
      });
    },
    [driveMV, reduceMotion, stopDrive]
  );

  const stepBy = useCallback(
    (direction: -1 | 1) => {
      const el = railRef.current;
      if (!el) return;
      const targets = metricsRef.current.targets;
      const current = settleTargetRef.current ?? el.scrollLeft;
      let target: number | null = null;
      if (direction > 0) {
        target = targets.find((position) => position > current + 2) ?? null;
      } else {
        for (let i = targets.length - 1; i >= 0; i--) {
          if (targets[i] < current - 2) {
            target = targets[i];
            break;
          }
        }
      }
      if (target !== null) glideTo(target);
    },
    [glideTo]
  );

  // A vertical mouse wheel pages the rail sideways while it still has room; at
  // either end the page scrolls on as usual. Trackpads scroll natively.
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    let accumulated = 0;
    let resetTimer = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
        // Native horizontal scrolling takes over: hand the rail back to it.
        if (driveRef.current) stopDrive();
        el.style.scrollSnapType = "";
        return;
      }
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const current = settleTargetRef.current ?? el.scrollLeft;
      if ((event.deltaY < 0 && current <= 2) || (event.deltaY > 0 && current >= max - 2)) return;
      event.preventDefault();
      accumulated += event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        accumulated = 0;
      }, 200);
      // One wheel notch (or a short run of them) moves exactly one card,
      // because the mandatory snap would otherwise pull a partial move back.
      if (Math.abs(accumulated) >= 50) {
        stepBy(accumulated > 0 ? 1 : -1);
        accumulated = 0;
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(resetTimer);
    };
  }, [stepBy, stopDrive]);

  // Click-and-drag for mouse and pen; touch keeps the browser's native panning.
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    let activeId: number | null = null;
    let startX = 0;
    let startScroll = 0;
    let pulled = false;
    let trail: { x: number; t: number }[] = [];

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.button !== 0) return;
      if (el.scrollWidth - el.clientWidth <= 2) return;
      const target = event.target as Element | null;
      // Links, buttons and the certificate disclosure keep their own clicks.
      if (target?.closest("a, button, summary, details, label, input, textarea, select")) return;
      activeId = event.pointerId;
      startX = event.clientX;
      startScroll = el.scrollLeft;
      pulled = false;
      trail = [];
      try {
        el.setPointerCapture(event.pointerId);
      } catch {
        // Capture is an enhancement; dragging still works while the pointer stays over the rail.
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (activeId !== event.pointerId) return;
      if (!pulled) {
        if (Math.abs(event.clientX - startX) < 4) return;
        pulled = true;
        stopDrive();
        startX = event.clientX;
        startScroll = el.scrollLeft;
        setDragging(true);
        el.style.scrollSnapType = "none";
        trail = [{ x: el.scrollLeft, t: performance.now() }];
      }
      el.scrollLeft = startScroll - (event.clientX - startX);
      const now = performance.now();
      trail.push({ x: el.scrollLeft, t: now });
      // Keep roughly the last 120ms so a flick is measured by recent travel, not a stale spike.
      while (trail.length > 2 && now - trail[0].t > 120) trail.shift();
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (activeId !== event.pointerId) return;
      activeId = null;
      try {
        if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      } catch {
        // The pointer was never captured (for example, a synthetic event).
      }
      if (!pulled) return;
      pulled = false;
      setDragging(false);
      const targets = metricsRef.current.targets;
      const now = performance.now();
      trail.push({ x: el.scrollLeft, t: now });
      while (trail.length > 2 && now - trail[0].t > 120) trail.shift();
      const first = trail[0];
      const last = trail[trail.length - 1];
      // px per ms, capped so a hard flick still lands on the next card.
      const scrollVelocity =
        trail.length > 1 && last.t > first.t ? clamp((last.x - first.x) / (last.t - first.t), -3.5, 3.5) : 0;
      const projected = el.scrollLeft + scrollVelocity * 1000 * 0.3;
      let target = targets[0] ?? 0;
      let closest = Infinity;
      for (const position of targets) {
        const distance = Math.abs(position - projected);
        if (distance < closest) {
          closest = distance;
          target = position;
        }
      }
      glideTo(target, scrollVelocity * 1000);
    };

    const onDragStart = (event: DragEvent) => event.preventDefault();
    const onTouchStart = () => {
      if (!driveRef.current) return;
      stopDrive();
      el.style.scrollSnapType = "";
    };

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerEnd);
    el.addEventListener("pointercancel", onPointerEnd);
    el.addEventListener("dragstart", onDragStart);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerEnd);
      el.removeEventListener("pointercancel", onPointerEnd);
      el.removeEventListener("dragstart", onDragStart);
      el.removeEventListener("touchstart", onTouchStart);
    };
  }, [glideTo, stopDrive]);

  return (
    <section id="courses" className="scroll-mt-16 overflow-hidden border-t border-line bg-[#E7DFD0] py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="eyebrow">04 — {t(COURSES_UI.label)}</p>

          <div className="flex items-center justify-end gap-4">
            <p aria-hidden="true" className="flex items-center font-mono text-[11px] tabular-nums tracking-[0.14em] text-muted">
              <FlipNumber value={twoDigit(index + 1)} direction={flipDirection} reduceMotion={!!reduceMotion} />
              {" / "}
              {twoDigit(total)}
            </p>
            <div className="flex gap-2">
              <RailButton label={t(COURSES_UI.prev)} direction="left" disabled={!edges.start} onClick={() => stepBy(-1)} />
              <RailButton label={t(COURSES_UI.next)} direction="right" disabled={!edges.end} onClick={() => stepBy(1)} />
            </div>
          </div>
        </div>
      </div>

      <div className="course-stage relative mt-8 md:mt-10">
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
              stepBy(-1);
            } else if (event.key === "ArrowRight") {
              event.preventDefault();
              stepBy(1);
            }
          }}
          className={`course-rail no-scrollbar relative flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain py-5 select-none ${
            edges.start || edges.end ? "cursor-grab" : ""
          } ${dragging ? "cursor-grabbing" : ""}`}
        >
          {COURSES.map((course, i) => (
            <CourseCard
              key={course.title}
              course={course}
              number={twoDigit(i + 1)}
              index={i}
              reduceMotion={!!reduceMotion}
              progress={depthProgress}
              layout={layout}
            />
          ))}
        </div>

        {/* Edge fades that let peeking cards dissolve into the section background */}
        <div aria-hidden="true" className={`course-fade course-fade-left ${edges.start ? "opacity-100" : "opacity-0"}`} />
        <div aria-hidden="true" className={`course-fade course-fade-right ${edges.end ? "opacity-100" : "opacity-0"}`} />
      </div>

      <div className="mx-auto mt-3 max-w-6xl px-6 md:px-10">
        <div aria-hidden="true" className="relative h-0.5 w-full overflow-hidden rounded-full bg-ink/10">
          <motion.div className="absolute inset-y-0 rounded-full bg-ink/60" style={{ width: barWidth, left: barLeft }} />
        </div>
        <p className="mt-6 text-sm text-muted">{t(COURSES_UI.note)}</p>
      </div>
    </section>
  );
}

/** Vertical roll of the active counter number. */
function FlipNumber({
  value,
  direction,
  reduceMotion,
}: {
  value: string;
  direction: 1 | -1;
  reduceMotion: boolean;
}) {
  return (
    <span className="relative inline-grid h-[1.35em] place-items-center overflow-hidden align-baseline leading-none">
      <AnimatePresence initial={false} custom={direction}>
        <motion.span
          key={value}
          custom={direction}
          variants={FLIP}
          initial="enter"
          animate="center"
          exit="exit"
          transition={reduceMotion ? { duration: 0 } : { duration: 0.34, ease: EASE }}
          className="col-start-1 row-start-1 flex items-center justify-center"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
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
    <motion.button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      whileTap={disabled ? undefined : { scale: 0.92 }}
      transition={TAP}
      className="grid h-11 w-11 place-items-center rounded-full border border-ink/25 text-ink transition-[color,background-color,border-color,opacity] duration-300 ease-out hover:border-ink hover:bg-ink hover:text-paper disabled:border-ink/15 disabled:text-ink/25 disabled:opacity-60 disabled:hover:bg-transparent disabled:hover:text-ink/25"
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
    </motion.button>
  );
}

/** One course card. Date, link and certificate image only show when set in content.ts. */
function CourseCard({
  course,
  number,
  index,
  reduceMotion,
  progress,
  layout,
}: {
  course: Course;
  number: string;
  index: number;
  reduceMotion: boolean;
  progress: MotionValue<number>;
  layout: RailLayout;
}) {
  const t = useT();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${pointerX}px ${pointerY}px, rgba(143, 196, 179, 0.4), rgba(143, 196, 179, 0) 70%)`;

  // Scroll-linked focus: cards near the middle of the rail stay crisp, cards
  // drifting toward the padded edges ease down to scale 0.96 and opacity 0.65.
  const depth = useTransform(progress, (value) => {
    if (!layout.step || !layout.clientWidth) return 0;
    const scrollLeft = clamp(value, 0, 1) * layout.max;
    const viewCenter = scrollLeft + layout.clientWidth / 2 - layout.padLeft;
    const cardCenter = index * layout.step + layout.cardWidth / 2;
    const reach = Math.max((layout.clientWidth / 2 - layout.padLeft) * 1.15, 1);
    return Math.min(1, Math.abs(cardCenter - viewCenter) / reach);
  });
  const depthScale = useTransform(depth, (value) => 1 - 0.04 * value);
  const depthOpacity = useTransform(depth, (value) => 1 - 0.35 * value);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.75, delay: Math.min(index, 4) * 0.08, ease: EASE }}
      className="flex w-[min(320px,calc(100vw-5rem))] shrink-0 snap-start snap-always sm:w-[360px]"
    >
      <motion.article
        data-course-card
        whileHover={reduceMotion ? undefined : LIFT}
        whileTap={reduceMotion ? undefined : PRESS}
        style={{ scale: depthScale, opacity: depthOpacity }}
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
