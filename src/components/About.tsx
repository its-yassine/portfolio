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
        <p className="eyebrow text-center">02 — {t(ABOUT.label)}</p>

        {/* The statement fills in while you scroll */}
        <ScrollText
          className="mx-auto mt-10 max-w-6xl text-center font-display text-[clamp(1.8rem,3.8vw,3.5rem)] leading-[1.18]"
          parts={parts}
        />

        <div className="mx-auto mt-20 max-w-2xl border-t border-line pt-10 text-center md:mt-28">
          <Reveal>
            <p className="text-base leading-relaxed text-ink/80 md:text-lg">{t(ABOUT.body)}</p>

            {/* The goal as a speech bubble */}
            <div className="goal-bubble mt-14 px-5 py-9 md:-mx-12 md:px-10 md:py-12">
              <p className="font-mono text-base font-semibold uppercase tracking-[0.16em] text-sand md:text-lg">
                {t(ABOUT.goalLabel)}
              </p>
              <p className="mt-4 font-display text-[clamp(1.15rem,5.4vw,2.25rem)] leading-[1.3] text-paper">
                {ABOUT.goal[lang].pre}
                <span className="goal-mark">{ABOUT.goal[lang].em}</span>
                {ABOUT.goal[lang].post}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
