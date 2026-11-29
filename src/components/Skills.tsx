"use client";

import { useT } from "@/context/LanguageContext";
import { SKILLS } from "@/data/content";
import Reveal from "./Reveal";

export default function Skills() {
  const t = useT();

  return (
    <section id="skills" className="scroll-mt-16 border-t border-line py-28 md:py-44">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-x-10">
        <p className="eyebrow lg:col-span-3">03 — {t(SKILLS.label)}</p>

        <Reveal className="lg:col-span-9">
          <dl>
            {SKILLS.groups.map((g, i) => (
              <div
                key={i}
                className="grid gap-2 border-b border-line py-5 first:border-t sm:grid-cols-[11rem_1fr] sm:items-baseline"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {t(g.title)}
                </dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-1 font-serif text-[clamp(1.9rem,3vw,3rem)] leading-tight">
                  {g.items.map((item, k) => (
                    <span key={item} className="transition-colors hover:italic hover:text-accent">
                      {item}
                      {k < g.items.length - 1 && (
                        <span aria-hidden="true" className="ml-5 text-line">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
