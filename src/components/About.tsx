"use client";

import { useLang, useT } from "@/context/LanguageContext";
import { ABOUT } from "@/data/content";
import Reveal from "./Reveal";
import ScrollText from "./ScrollText";

export default function About() {
  const t = useT();
  const { lang } = useLang();
  const lead = ABOUT.lead[lang];

  return (
    <section id="about" className="scroll-mt-16 py-28 md:py-44">
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <p className="eyebrow">02 — {t(ABOUT.label)}</p>

        {/* The statement fills in while you scroll */}
        <ScrollText
          className="mt-10 max-w-6xl font-serif text-[clamp(2.1rem,5.2vw,5.4rem)] leading-[1.05] tracking-[-0.015em]"
          parts={[
            { text: lead.pre },
            { text: lead.em, em: true },
            { text: lead.post },
          ]}
        />

        <div className="mt-20 grid gap-14 border-t border-line pt-10 md:mt-28 lg:grid-cols-12 lg:gap-x-10">
          <Reveal className="lg:col-span-5">
            <p className="text-base leading-relaxed text-ink/80 md:text-lg">{t(ABOUT.body)}</p>

            <div className="mt-12">
              <p className="eyebrow">{t(ABOUT.goalLabel)}</p>
              <p className="mt-3 font-serif text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.12]">
                {t(ABOUT.goal)}
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={120}>
            <p className="eyebrow">{t(ABOUT.focusLabel)}</p>
            <ol className="mt-5">
              {ABOUT.focus.map((f, i) => (
                <li
                  key={i}
                  className="group flex items-baseline gap-5 border-b border-line py-4 first:border-t transition-[padding] duration-300 hover:pl-3"
                >
                  <span className="font-mono text-[11px] text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-base transition-colors group-hover:text-accent md:text-lg">
                    {t(f)}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
