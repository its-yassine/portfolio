"use client";

import { useT } from "@/context/LanguageContext";
import { COURSES, COURSES_UI, type Course } from "@/data/content";
import Reveal from "./Reveal";

export default function Courses() {
  const t = useT();

  return (
    <section id="courses" className="scroll-mt-16 border-t border-line py-28 md:py-44">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-x-10">
        <p className="eyebrow lg:col-span-3">04 — {t(COURSES_UI.label)}</p>

        <div className="lg:col-span-9">
          <ol className="grid gap-x-10 gap-y-12 md:grid-cols-2">
            {COURSES.map((c, i) => (
              <Reveal key={c.title} delay={i * 90}>
                <CourseItem course={c} number={String(i + 1).padStart(2, "0")} />
              </Reveal>
            ))}
          </ol>
          <p className="mt-14 text-sm text-muted">{t(COURSES_UI.note)}</p>
        </div>
      </div>
    </section>
  );
}

/** One course. Date, link and certificate image only show when set in content.ts. */
function CourseItem({ course, number }: { course: Course; number: string }) {
  const t = useT();

  return (
    <li className="group flex h-full flex-col border-t border-ink pt-5">
      <div className="flex items-center justify-between font-mono text-xs text-muted">
        <span>{number}</span>
        <span className="uppercase tracking-[0.14em]">{t(COURSES_UI.certificate)}</span>
      </div>

      <h3 className="mt-8 font-serif text-[clamp(1.9rem,2.8vw,2.75rem)] leading-[1.05] tracking-[-0.01em] transition-[font-style] group-hover:italic">
        {course.title}
      </h3>
      <p className="mt-3 text-sm text-muted">{course.institution}</p>

      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-10 text-sm">
        {course.date && <span className="font-mono text-xs text-muted">{course.date}</span>}
        {course.url && (
          <a href={course.url} target="_blank" rel="noopener noreferrer" className="link">
            {t(COURSES_UI.verify)}{" "}
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
            <span className="sr-only"> {course.title} (opens in a new tab)</span>
          </a>
        )}
      </div>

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
    </li>
  );
}
