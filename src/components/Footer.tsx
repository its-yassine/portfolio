"use client";

import { useT } from "@/context/LanguageContext";
import { FOOTER } from "@/data/content";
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
