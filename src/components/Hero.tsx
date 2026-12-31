"use client";

import { useT } from "@/context/LanguageContext";
import { HERO, RESUME_LABEL, UI_LABELS } from "@/data/content";
import { SITE } from "@/data/site";

const delay = (s: number) => ({ ["--d" as string]: `${s}s` });

/** Intro: a portrait card beside a spoken-style greeting, then actions. */
export default function Hero() {
  const t = useT();
  const link = "link text-sm";

  return (
    <section id="home" className="px-6 pb-20 pt-28 md:px-10 md:pb-28 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-start gap-8 md:grid-cols-[minmax(0,19rem)_1fr] md:items-center md:gap-16">
        {/* Portrait card: full colour on a warm backdrop */}
        <div className="fade-up relative mx-auto w-60 sm:w-72 md:w-full" style={delay(0.1)}>
          {/* Offset block behind the card for depth */}
          <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-accent/15" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_32%,#F6F0E4_0%,#E7DCC7_55%,#D3C3A6_100%)] shadow-[0_30px_60px_-25px_rgba(20,18,15,0.45)] ring-1 ring-ink/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/portrait.webp"
              alt={t(HERO.photoAlt)}
              width={1200}
              height={1165}
              fetchPriority="high"
              decoding="async"
              className="absolute bottom-0 left-1/2 h-[93%] w-auto max-w-none -translate-x-1/2 select-none contrast-[1.03] saturate-[1.04]"
            />
          </div>
        </div>

        <div className="min-w-0 text-center md:text-left">
          <p className="eyebrow fade-up" style={delay(0.15)}>
            {t(HERO.eyebrow)}
          </p>

          <h1
            className="fade-up mt-4 text-balance font-display text-[clamp(2.6rem,6vw,5rem)] leading-[1.05]"
            style={delay(0.22)}
          >
            {t(HERO.greeting)} <em className="text-accent">{SITE.shortName}</em>.
          </h1>

          <p
            className="fade-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/75 md:mx-0 md:text-xl"
            style={delay(0.32)}
          >
            {t(HERO.intro)}
          </p>

          <div className="fade-up mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start" style={delay(0.42)}>
            <a href="#projects" className="pill bg-ink text-paper hover:bg-accent">
              {t(HERO.explore)} <span aria-hidden="true">↓</span>
            </a>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-5 py-2.5 text-sm font-medium">
              <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-accent" />
              {t(HERO.open)}
            </p>
          </div>

          <div className="fade-up mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:justify-start" style={delay(0.5)}>
            {SITE.resumeUrl && (
              <a href={SITE.resumeUrl} download className={link}>
                {t(RESUME_LABEL)} ↓
              </a>
            )}
            <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" className={link}>
              GitHub ↗<span className="sr-only"> {t(UI_LABELS.newTab)}</span>
            </a>
            {SITE.linkedinUrl && (
              <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer" className={link}>
                LinkedIn ↗<span className="sr-only"> {t(UI_LABELS.newTab)}</span>
              </a>
            )}
            <a href={`mailto:${SITE.email}`} className={link}>
              {t(UI_LABELS.email)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
