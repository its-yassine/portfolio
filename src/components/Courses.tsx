"use client";

import { useT } from "@/context/LanguageContext";
import { COURSES, COURSES_UI, UI_LABELS, type Course } from "@/data/content";
import Reveal from "./Reveal";

/** Courses as a 2×2 grid of equal cards, using main's tokens. Verify links sit at each card's bottom edge. */
export default function Courses() {
  const t = useT();

  return (
    <section id="courses" className="scroll-mt-16 border-t border-line py-28 md:py-44">
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <p className="eyebrow text-center">04 — {t(COURSES_UI.label)}</p>

        <ol className="mt-12 grid list-none gap-5 text-left md:mt-16 md:grid-cols-2 md:gap-6">
          {COURSES.map((c, i) => (
            <CourseCard key={c.title} course={c} number={String(i + 1).padStart(2, "0")} delay={i * 80} />
          ))}
        </ol>

        <p className="mt-10 text-center text-sm text-muted">{t(COURSES_UI.note)}</p>
      </div>
    </section>
  );
}

/**
 * One course as a list item card. Date, link and certificate image only show when set in content.ts.
 * The reveal animation sits inside the <li>, so the list only ever contains list items.
 */
function CourseCard({
  course,
  number,
  delay,
}: {
  course: Course;
  number: string;
  delay: number;
}) {
  const t = useT();

  return (
    <li className="h-full">
      <Reveal delay={delay} className="h-full">
        <article className="flex h-full flex-col rounded-[24px] border border-line bg-card p-7 transition-colors duration-300 hover:border-ink md:p-9">
          <span className="font-mono text-xs text-muted">{number}</span>

          <h3 className="mt-6 font-serif text-[clamp(2rem,3vw,2.8rem)] leading-[1.08] tracking-[-0.01em]">
            {course.title}
          </h3>

          <p className="mt-4 text-sm text-muted">
            {course.institution}
            {course.date && <span className="block font-mono text-xs">{course.date}</span>}
          </p>

          {course.image && (
            <details className="mt-6">
              <summary className="cursor-pointer text-sm text-accent">{t(COURSES_UI.show)}</summary>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={course.image}
                alt={course.title}
                loading="lazy"
                className="mt-4 w-full rounded border border-line"
              />
            </details>
          )}

          {course.url && (
            <div className="mt-auto pt-8">
              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-1.5 text-sm"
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
            </div>
          )}
        </article>
      </Reveal>
    </li>
  );
}
