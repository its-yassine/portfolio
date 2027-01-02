"use client";

import { useT } from "@/context/LanguageContext";
import { FOOTER, RESUME_LABEL, UI_LABELS } from "@/data/content";
import { SITE } from "@/data/site";

export default function Footer() {
  const t = useT();

  return (
    <footer data-dark="" className="overflow-hidden bg-ink pb-[calc(1rem+env(safe-area-inset-bottom))] text-sand">
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <div className="flex flex-col gap-3 border-t border-nightline py-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            ©{" "}
            {/* Runs in the visitor's browser, so the year is always current */}
            <span suppressHydrationWarning>{new Date().getFullYear()}</span> {SITE.name} ·{" "}
            {t(FOOTER.tagline)}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {SITE.resumeUrl && (
              <a href={SITE.resumeUrl} download className="inline-flex min-h-11 items-center px-2 underline decoration-sand/50 underline-offset-[5px] transition-colors hover:text-paper hover:decoration-paper">
                {t(RESUME_LABEL)}
              </a>
            )}
            <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`GitHub ${t(UI_LABELS.newTab)}`} title="GitHub" className="group inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-nightline text-paper transition-colors hover:border-glow hover:bg-glow hover:text-ink">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.51.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </a>
            <a href={`mailto:${SITE.email}`} aria-label={t(UI_LABELS.email)} title={t(UI_LABELS.email)} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-nightline text-paper transition-colors hover:border-glow hover:bg-glow hover:text-ink">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.25" y="5.25" width="17.5" height="13.5" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
          </div>
          <a
            href="#home"
            className="inline-flex min-h-11 w-fit items-center underline decoration-sand/50 underline-offset-[5px] transition-colors hover:text-paper hover:decoration-paper"
          >
            {t(FOOTER.top)} ↑
          </a>
        </div>

        {/* Oversized decorative wordmark with breathing room below the glyphs. */}
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap pb-3 text-center font-display text-[clamp(1.6rem,8.4vw,7.8rem)] leading-[1.05] tracking-[-0.03em] text-paper/95"
        >
          Yassine <em className="text-glow">El Mourabit</em>
        </p>
      </div>
    </footer>
  );
}
