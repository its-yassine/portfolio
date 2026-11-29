"use client";

import { useLang, useT } from "@/context/LanguageContext";
import { ABOUT, HERO } from "@/data/content";
import Reveal, { RevealHeading } from "./Reveal";

export default function About() {
  const t = useT();
  const { lang } = useLang();
  const lead = ABOUT.lead[lang];

  return (
    <section id="about" className="scroll-mt-16 border-t border-line py-28 md:py-44">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-x-10">
        {/* Left column: label and a small crop of the portrait */}
        <div className="lg:col-span-3">
          <p className="eyebrow">02 — {t(ABOUT.label)}</p>

          <Reveal className="mt-8 hidden sm:block">
            <figure className="w-44 md:w-52">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E7DFD0]">
                {/* Same cut-out as the hero, cropped to the face */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/portrait.webp"
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="absolute left-[-52%] top-[-2%] w-[205%] max-w-none grayscale-[0.95] contrast-[1.06] sepia-[0.12]"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                {t(HERO.location)}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Right column: lead, body, goal and focus */}
        <div className="lg:col-span-9">
          <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3.5rem)] leading-[1.12] tracking-[-0.01em]">
            <RevealHeading>
              {lead.pre}
              <em className="text-accent">{lead.em}</em>
              {lead.post}
            </RevealHeading>
          </h2>

          <Reveal>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink/80 md:text-lg">
              {t(ABOUT.body)}
            </p>

            <div className="mt-16 grid gap-12 border-t border-line pt-10 md:grid-cols-2 md:gap-14">
              <div>
                <p className="eyebrow">{t(ABOUT.goalLabel)}</p>
                <p className="mt-5 font-serif text-[clamp(1.6rem,2.4vw,2.4rem)] leading-[1.15]">
                  {t(ABOUT.goal)}
                </p>
              </div>
              <div>
                <p className="eyebrow">{t(ABOUT.focusLabel)}</p>
                <ul className="mt-5 text-sm md:text-base">
                  {ABOUT.focus.map((f, i) => (
                    <li key={i} className="flex items-baseline gap-4 border-b border-line py-2.5 first:pt-0">
                      <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                      {t(f)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
