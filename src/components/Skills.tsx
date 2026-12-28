"use client";

import { useT } from "@/context/LanguageContext";
import { SKILLS } from "@/data/content";
import Reveal from "./Reveal";

/**
 * Skills as a 3×2 bento of equal cards, using main's tokens (paper, card, line, ink, muted).
 * Text inside each card stays left-aligned.
 */
export default function Skills() {
  const t = useT();

  return (
    <section id="skills" className="scroll-mt-16 border-t border-line py-28 md:py-44">
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <p className="eyebrow text-center">03 — {t(SKILLS.label)}</p>

        <Reveal className="mt-12 md:mt-16">
          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {SKILLS.groups.map((g, i) => (
              <article
                key={i}
                className="flex h-full flex-col rounded-[24px] border border-line bg-card p-7 transition-colors duration-300 hover:border-ink md:p-8"
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{t(g.title)}</h3>
                <ul className="mt-6 flex flex-1 flex-wrap content-start gap-x-6 gap-y-3 font-serif text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.1] tracking-[-0.01em]">
                  {g.items.map((item) => (
                    <li key={item} className="transition-colors duration-300 hover:italic hover:text-accent">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
