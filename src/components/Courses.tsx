"use client";

import { useState } from "react";
import { useT } from "@/context/LanguageContext";
import { COURSES, COURSES_UI, type Course } from "@/data/content";
import Reveal from "./Reveal";

export default function Courses() {
  const t = useT();
  // Only one row can be open at a time
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="courses" className="scroll-mt-16 border-t border-line py-28 md:py-44">
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <p className="eyebrow">04 — {t(COURSES_UI.label)}</p>

        {/* Hovering one row softly dims the others */}
        <ol className="group/list mt-12 border-t border-ink md:mt-16">
          {COURSES.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <CourseRow
                id={`course-${i}`}
                course={c}
                number={String(i + 1).padStart(2, "0")}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </Reveal>
          ))}
        </ol>

        <p className="mt-10 text-sm text-muted">{t(COURSES_UI.note)}</p>
      </div>
    </section>
  );
}

/** "University of Michigan · Coursera" becomes a name line and a platform line. */
function splitInstitution(institution: string) {
  const [name, platform = ""] = institution.split(" · ");
  return { name, platform };
}

function CourseRow({
  id,
  course,
  number,
  open,
  onToggle,
}: {
  id: string;
  course: Course;
  number: string;
  open: boolean;
  onToggle: () => void;
}) {
  const t = useT();
  const { name, platform } = splitInstitution(course.institution);

  return (
    <li className="group/row relative border-b border-line transition-[opacity,background-color] duration-500 hover:bg-[#EFE8DA] group-hover/list:opacity-50 hover:!opacity-100">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="grid w-full items-baseline gap-x-8 gap-y-3 py-7 text-left md:grid-cols-[4rem_1fr_16rem_3rem] md:py-9"
      >
        <span className="font-mono text-xs text-muted transition-colors duration-500 group-hover/row:text-accent">
          {number}
        </span>

        <h3 className="font-serif text-[clamp(1.8rem,3.2vw,3.2rem)] leading-[1.05] tracking-[-0.01em] transition-transform duration-500 ease-out group-hover/row:translate-x-2">
          {course.title}
        </h3>

        <p className="text-sm">
          <span className="block text-ink">{name}</span>
          {platform && <span className="block font-mono text-xs text-muted">{platform}</span>}
          {course.date && <span className="block font-mono text-xs text-muted">{course.date}</span>}
        </p>

        <span
          aria-hidden="true"
          className={`font-mono text-lg text-muted transition-transform duration-500 md:justify-self-end ${
            open ? "rotate-45" : ""
          }`}
        >
          +
        </span>
      </button>

      {/* Hairline sweep: a 1px accent line draws across the bottom on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-700 ease-out group-hover/row:scale-x-100"
      />

      {/* Expandable detail drawer. Collapsed content is inert, so it can't be tabbed into. */}
      <div
        id={id}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="pb-9 md:pl-[6rem] md:pr-[19rem]">
            {course.skills && (
              <ul className="flex flex-wrap gap-2">
                {course.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            )}

            {course.url && (
              <a
                href={course.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link group/link mt-6 inline-flex items-center gap-1.5 text-sm"
              >
                {t(COURSES_UI.verify)}
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-500 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                >
                  ↗
                </span>
                <span className="sr-only"> {course.title} (opens in a new tab)</span>
              </a>
            )}

            {course.image && (
              <details className="mt-6">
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
          </div>
        </div>
      </div>
    </li>
  );
}
