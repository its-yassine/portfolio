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
    <section id="about" className="scroll-mt-16 bg-[#16161A] py-28 md:py-44">
      <div className="mx-auto max-w-[88rem] px-6 text-center md:px-10">
        <p className="eyebrow">02 — {t(ABOUT.label)}</p>

        {/* The statement fills in while you scroll */}
        <ScrollText
          className="mx-auto mt-10 max-w-6xl text-center font-serif text-[clamp(2.1rem,5.2vw,5.4rem)] leading-[1.05] tracking-[-0.015em]"
          parts={parts}
        />

        <Reveal className="mx-auto mt-20 max-w-2xl border-t border-[#2E2E36] pt-10 md:mt-28">
          <p className="text-base leading-relaxed text-ink/80 md:text-lg">{t(ABOUT.body)}</p>

          {/* Left-aligned inside the card, the card itself is centred */}
          <div className="mt-12 border-l-4 border-accent bg-[#1A1A1F] p-6 text-left shadow-[0_18px_55px_-42px_rgba(0,0,0,0.8)] md:p-9">
            <p className="eyebrow text-accent">{t(ABOUT.goalLabel)}</p>
            <p className="mt-4 font-serif text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.1] tracking-[-0.01em] text-ink">
              {t(ABOUT.goal)}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
