"use client";

import { useEffect, useState } from "react";
import { useT } from "@/context/LanguageContext";
import { CLOCK, CONTACT, FOOTER, HERO, UI_LABELS } from "@/data/content";
import { SITE } from "@/data/site";

function timeIn(zone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: zone,
  }).format(new Date());
}

/** Editorial footer: a slow italic marquee, local times, copy-email and social links. */
export default function Footer() {
  const t = useT();
  const [times, setTimes] = useState<{ ma: string; de: string } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const tick = () => setTimes({ ma: timeIn("Africa/Casablanca"), de: timeIn("Europe/Berlin") });
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the email link next to it still works
    }
  };

  // Only existing copy from content.ts, so nothing new is claimed here
  const tickerItems = [t(HERO.open), ...HERO.focus, t(HERO.location)];
  const ticker = [...tickerItems, ...tickerItems];

  return (
    <footer className="overflow-hidden text-sand">
      {/* Marquee: decorative, the same words appear in the page */}
      <div
        aria-hidden="true"
        className="marquee overflow-hidden whitespace-nowrap border-y border-line py-6 font-serif italic text-[clamp(1.8rem,3.6vw,3rem)] leading-none text-ink/90"
      >
        <div className="marquee-track">
          {ticker.map((item, i) => (
            <span key={i} className="flex items-center">
              <span className="pr-8">{item}</span>
              <span aria-hidden="true" className="pr-8 text-glow">
                •
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        {/* Status, local times, email, socials */}
        <div className="grid gap-10 py-14 md:grid-cols-3 md:gap-8">
          <div className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="pulse-dot mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#4ADE80]"
            />
            <p className="text-ink">{t(HERO.open)}</p>
          </div>

          <p className="font-mono text-[11px] uppercase tracking-[0.14em] [font-variant-numeric:tabular-nums_slashed-zero]">
            <span>{t(CLOCK.label)}</span>
            <span aria-hidden="true"> — </span>
            <span>
              Casablanca {times?.ma ?? "--:--"}
              <span aria-hidden="true"> · </span>
              Berlin {times?.de ?? "--:--"}
            </span>
          </p>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <span className="ring-cta">
              <button
                type="button"
                onClick={copyEmail}
                className="block whitespace-nowrap rounded-full bg-paper px-4 py-1.5 text-sm text-ink"
              >
                {copied ? t(CONTACT.copied) : t(CONTACT.copy)}
                <span className="sr-only"> {SITE.email}</span>
              </button>
            </span>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <li>
                <a
                  href={SITE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-sand/50 underline-offset-[5px] transition-colors hover:text-ink hover:decoration-ink"
                >
                  GitHub ↗<span className="sr-only"> {t(UI_LABELS.newTab)}</span>
                </a>
              </li>
              {SITE.linkedinUrl && (
                <li>
                  <a
                    href={SITE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-sand/50 underline-offset-[5px] transition-colors hover:text-ink hover:decoration-ink"
                  >
                    LinkedIn ↗<span className="sr-only"> {t(UI_LABELS.newTab)}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line py-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            ©{" "}
            {/* Runs in the visitor's browser, so the year is always current */}
            <span suppressHydrationWarning>{new Date().getFullYear()}</span> {SITE.name} ·{" "}
            {t(FOOTER.tagline)}
          </p>
          <a
            href="#home"
            className="w-fit underline decoration-sand/50 underline-offset-[5px] transition-colors hover:text-ink hover:decoration-ink"
          >
            {t(FOOTER.top)} ↑
          </a>
        </div>

        {/* Large wordmark, cropped by the bottom edge. Decorative. */}
        <p
          aria-hidden="true"
          className="select-none whitespace-nowrap font-serif text-[clamp(2.6rem,13.4vw,16rem)] leading-[0.92] tracking-[-0.03em] text-ink/95"
          style={{ marginBottom: "-0.14em" }}
        >
          Yassine <em className="text-glow">El Mourabit</em>
        </p>
      </div>
    </footer>
  );
}
