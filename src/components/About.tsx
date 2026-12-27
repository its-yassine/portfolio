"use client";

import { useMemo } from "react";
import { useLang, useT } from "@/context/LanguageContext";
import { ABOUT } from "@/data/content";
import Reveal from "./Reveal";
import ScrollText from "./ScrollText";

export default function About() {
  const t = useT();
  const { lang } = useLang();
  const lead = ABOUT.lead[lang];
  // Stable reference, so ScrollText does not re-attach its scroll listener on every render
  const parts = useMemo(
    () => [
      { text: lead.pre },
      { text: lead.em, em: true },
      { text: lead.post },
    ],
    [lead]
  );

  return (
    <section id="about" className="section-rhythm scroll-mt-16 py-24 md:py-32">
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <p className="eyebrow">02 — {t(ABOUT.label)}</p>

        {/* The statement fills in while you scroll */}
        <ScrollText
          className="editorial-copy mt-10 max-w-6xl font-serif text-[clamp(2.1rem,5.2vw,5.4rem)] leading-[1.05] tracking-[-0.015em]"
          parts={parts}
        />

        <div className="mt-16 grid grid-cols-1 max-w-6xl gap-10 border-t border-line pt-8 md:mt-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] lg:items-start lg:gap-16">
          <Reveal className="min-w-0">
            <p className="text-base leading-relaxed text-ink/80 md:text-lg">{t(ABOUT.body)}</p>
          </Reveal>
          <Reveal className="min-w-0" delay={90}>
            <div className="border-l border-line bg-card p-6 shadow-[0_12px_36px_-30px_rgba(60,58,54,0.22)] md:p-8">
              <p className="eyebrow text-accent">{t(ABOUT.goalLabel)}</p>
              <p className="mt-4 break-words font-serif text-[clamp(1.65rem,2.6vw,2.3rem)] leading-[1.1] tracking-[-0.01em] text-ink">
                {t(ABOUT.goal)}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
