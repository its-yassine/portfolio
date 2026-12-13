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
                className="grid gap-2 border-b border-line py-6 first:border-t sm:grid-cols-[11rem_1fr] sm:items-baseline md:py-8"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {t(g.title)}
                </dt>
                <dd className="flex flex-wrap gap-x-6 gap-y-1 font-serif text-[clamp(2.2rem,4.2vw,4.4rem)] leading-[1.02] tracking-[-0.01em]">
                  {g.items.map((item, k) => (
                    <span key={item} className="transition-colors duration-300 hover:italic hover:text-accent">
                      {item}
                      {k < g.items.length - 1 && (
                        <span aria-hidden="true" className="ml-6 text-line">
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
