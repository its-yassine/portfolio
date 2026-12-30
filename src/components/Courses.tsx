"use client";

import { useT } from "@/context/LanguageContext";
import { COURSES, COURSES_UI, UI_LABELS, type Course } from "@/data/content";
import Reveal from "./Reveal";

/**
 * Courses as a numbered ledger on a warm beige band, so they don't read like
 * the skills cards above. A whole row is the verify link and inverts on hover.
 */
export default function Courses() {
  const t = useT();

  return (
    <section id="courses" className="scroll-mt-16 border-t border-line bg-[#E7DFD0] py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <p className="eyebrow text-center">04 — {t(COURSES_UI.label)}</p>

        <ol className="mt-12 list-none border-t border-ink/20 md:mt-16">
          {COURSES.map((c, i) => (
            <CourseRow key={c.title} course={c} number={String(i + 1).padStart(2, "0")} delay={i * 80} />
          ))}
        </ol>

        <p className="mt-10 text-center text-sm text-muted">{t(COURSES_UI.note)}</p>
      </div>
    </section>
  );
}

/** One course. Date, link and certificate image only show when set in content.ts. */
function CourseRow({ course, number, delay }: { course: Course; number: string; delay: number }) {
  const t = useT();

  return (
    <li className="border-b border-ink/20">
      <Reveal delay={delay}>
        <article className="group relative grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 px-2 py-8 transition-colors duration-300 focus-within:bg-ink focus-within:text-paper hover:bg-ink hover:text-paper md:grid-cols-[7rem_1fr_auto] md:gap-x-8 md:px-6 md:py-10">
          <span
            aria-hidden="true"
            className="self-start font-serif text-5xl italic leading-none text-accent transition-colors duration-300 group-focus-within:text-glow group-hover:text-glow md:self-center md:text-7xl"
          >
            {number}
          </span>

          <div className="min-w-0">
            <h3 className="font-serif text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.08] tracking-[-0.01em]">
              {course.title}
            </h3>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] opacity-75">
              {course.institution}
              {course.date && <span className="block">{course.date}</span>}
            </p>

            {course.image && (
              <details className="relative z-10 mt-4">
                <summary className="cursor-pointer text-sm underline">{t(COURSES_UI.show)}</summary>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={course.image} alt={course.title} loading="lazy" className="mt-4 w-full rounded" />
              </details>
            )}
          </div>

          {course.url && (
            // The ::after layer stretches the link over the whole row
            <a
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="col-start-2 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full border border-current px-5 py-2.5 text-sm transition-colors duration-300 after:absolute after:inset-0 focus-visible:outline-glow group-focus-within:border-paper group-focus-within:bg-paper group-focus-within:text-ink group-hover:border-paper group-hover:bg-paper group-hover:text-ink md:col-start-3"
            >
              {t(COURSES_UI.verify)}
              <span aria-hidden="true" className="nudge">
                ↗
              </span>
              <span className="sr-only">
                {" "}
                {course.title} {t(UI_LABELS.newTab)}
              </span>
            </a>
          )}
        </article>
      </Reveal>
    </li>
  );
}
