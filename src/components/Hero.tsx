"use client";

import { useT } from "@/context/LanguageContext";
import { HERO, RESUME_LABEL, UI_LABELS } from "@/data/content";
import { SITE } from "@/data/site";

const delay = (s: number) => ({ ["--d" as string]: `${s}s` });

/** Intro: a portrait card beside a spoken-style greeting, then actions. */
export default function Hero() {
  const t = useT();
  const iconButton = "group relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-line bg-card text-ink transition-colors hover:border-accent hover:bg-accent hover:text-paper focus-visible:border-accent";
  const tooltip = "pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-2.5 py-1.5 text-xs font-medium text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100";

  return (
    <section id="home" className="px-6 pb-20 pt-24 md:px-10 md:pb-28 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-start gap-6 md:grid-cols-[minmax(0,19rem)_1fr] md:items-center md:gap-16">
        {/* Portrait card: full colour on a warm backdrop */}
        <div className="fade-up relative mx-auto w-52 sm:w-72 md:w-full" style={delay(0.1)}>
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
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-5 py-2.5 text-sm">
              <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-accent" />
              {t(HERO.open)}
            </p>
          </div>

          <div className="fade-up mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start" style={delay(0.5)}>
            {SITE.resumeUrl && (
              <a
                href={SITE.resumeUrl}
                download
                className="inline-flex min-h-11 items-center gap-1 rounded-full bg-paper px-3 py-2 text-sm font-semibold text-ink transition-colors hover:bg-glow"
              >
                {t(RESUME_LABEL)} <span aria-hidden="true">↓</span>
              </a>
            )}
            <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub ${t(UI_LABELS.newTab)}`} title="GitHub" className={iconButton}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.51.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              <span className={tooltip}>GitHub</span>
            </a>
            {SITE.linkedinUrl && (
              <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn ${t(UI_LABELS.newTab)}`} title="LinkedIn" className={iconButton}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M5.2 3.5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM3.8 8.2h2.9v12.3H3.8zM9 8.2h2.8v1.7h.04a3.1 3.1 0 0 1 2.8-1.9c3 0 3.6 2 3.6 4.6v7.9h-2.9v-7c0-1.7 0-3.2-1.9-3.2s-2.2 1.5-2.2 3.1v7.1H9z" />
                </svg>
                <span className={tooltip}>LinkedIn</span>
              </a>
            )}
            <a href={`mailto:${SITE.email}`} aria-label={t(UI_LABELS.email)} title={t(UI_LABELS.email)} className={iconButton}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.25" y="5.25" width="17.5" height="13.5" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              <span className={tooltip}>{t(UI_LABELS.email)}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
