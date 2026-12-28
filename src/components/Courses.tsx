"use client";

import { useT } from "@/context/LanguageContext";
import { COURSES, COURSES_UI, UI_LABELS, type Course } from "@/data/content";
import Reveal from "./Reveal";

export default function Courses() {
  const t = useT();

  return (
    <section id="courses" className="scroll-mt-16 border-t border-line py-28 md:py-44">
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <p className="eyebrow">04 — {t(COURSES_UI.label)}</p>

        <ol className="mt-12 border-t border-ink md:mt-16">
          {COURSES.map((c, i) => (
            <CourseRow
              key={c.title}
              course={c}
              number={String(i + 1).padStart(2, "0")}
              delay={i * 80}
            />
          ))}
        </ol>

        <p className="mt-10 text-sm text-muted">{t(COURSES_UI.note)}</p>
      </div>
    </section>
  );
}

/**
 * One course as a list item. Date, link and certificate image only show when set in content.ts.
 * The reveal animation sits inside the <li>, so the list only ever contains list items.
 */
function CourseRow({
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
    <li className="group border-b border-line">
      <Reveal delay={delay}>
        <div className="grid items-baseline gap-x-8 gap-y-3 py-7 transition-[padding] duration-300 md:grid-cols-[4rem_1fr_16rem_9rem] md:py-9 md:hover:pl-3">
          <span className="font-mono text-xs text-muted [font-variant-numeric:tabular-nums_slashed-zero]">
            {number}
          </span>

          <h3 className="font-serif text-[clamp(2.2rem,3.8vw,3.9rem)] leading-[1.05] tracking-[-0.01em] transition-[font-style,color] group-hover:italic group-hover:text-accent">
            {course.title}
          </h3>

          <p className="text-sm text-muted">
            {course.institution}
            {course.date && (
              <span className="block font-mono text-xs [font-variant-numeric:tabular-nums_slashed-zero]">
                {course.date}
              </span>
            )}
          </p>

          <div className="md:text-right">
            {course.url && (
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
            )}
          </div>
        </div>

        {course.image && (
          <details className="pb-7 md:pl-[6rem]">
            <summary className="cursor-pointer text-sm text-accent">{t(COURSES_UI.show)}</summary>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={course.image}
              alt={course.title}
              loading="lazy"
              className="mt-4 w-full max-w-xl rounded border border-line"
            />
          </details>
        )}
      </Reveal>
    </li>
  );
}
