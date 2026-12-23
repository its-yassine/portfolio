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
    <section id="about" className="scroll-mt-16 py-28 md:py-44">
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <p className="eyebrow">02 — {t(ABOUT.label)}</p>

        {/* The statement fills in while you scroll */}
        <ScrollText
          className="mt-10 max-w-6xl font-serif text-[clamp(2.1rem,5.2vw,5.4rem)] leading-[1.05] tracking-[-0.015em]"
          parts={parts}
        />

        <div className="mt-20 grid gap-14 border-t border-line pt-10 md:mt-28 lg:grid-cols-12 lg:gap-x-10">
          <Reveal className="lg:col-span-5">
            <p className="text-base leading-relaxed text-ink/80 md:text-lg">{t(ABOUT.body)}</p>

            <div className="mt-12 border-l-4 border-accent bg-card p-6 shadow-[0_1px_0_rgba(20,18,15,0.04)] md:p-9">
              <p className="eyebrow text-accent">{t(ABOUT.goalLabel)}</p>
              <p className="mt-4 font-serif text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.1] tracking-[-0.01em] text-ink">
                {t(ABOUT.goal)}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
