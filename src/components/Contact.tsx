"use client";

import { useState } from "react";
import { useT } from "@/context/LanguageContext";
import { CONTACT, RESUME_LABEL } from "@/data/content";
import { SITE } from "@/data/site";
import LiveClock from "./LiveClock";
import Magnetic from "./Magnetic";
import Reveal, { RevealHeading } from "./Reveal";

export default function Contact() {
  const t = useT();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      // Fallback for older browsers
      const input = document.createElement("textarea");
      input.value = SITE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" data-dark="" className="scroll-mt-16 bg-ink py-28 text-paper md:py-44">
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <p className="eyebrow !text-sand text-center">05 — {t(CONTACT.label)}</p>

        <h2 className="mx-auto mt-8 max-w-5xl text-center font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.05]">
          <RevealHeading>
            {t(CONTACT.title.pre)}
            <em className="text-glow">{t(CONTACT.title.em)}</em>
          </RevealHeading>
        </h2>

        <Reveal>
          <p className="mx-auto mt-8 max-w-lg text-center text-base leading-relaxed text-paper/80 md:text-lg">
            {t(CONTACT.message)}
          </p>

          {/* Email: big, with a copy button */}
          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 border-t border-nightline pt-10 text-center">
            <a
              href={`mailto:${SITE.email}`}
              className="break-all font-display text-[clamp(1.1rem,3.2vw,2.8rem)] leading-tight underline decoration-nightline decoration-1 underline-offset-[10px] transition-colors hover:text-glow hover:decoration-glow"
            >
              {SITE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="min-h-11 rounded-full border border-nightline px-4 py-2 text-sm transition-colors hover:border-paper"
            >
              {copied ? t(CONTACT.copied) : t(CONTACT.copy)}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? t(CONTACT.copied) : ""}
            </span>
          </div>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {SITE.resumeUrl && (
              <li>
                <Magnetic>
                  <a href={SITE.resumeUrl} download className="pill bg-paper text-ink hover:bg-glow">
                    {t(RESUME_LABEL)} <span aria-hidden="true">↓</span>
                  </a>
                </Magnetic>
              </li>
            )}
            <li>
              <a
                href={SITE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-nightline text-paper transition-colors hover:border-glow hover:bg-glow hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.11 5.51.4.35.75 1.02.75 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>
            </li>
            <li>
              {SITE.linkedinUrl ? (
                <a
                  href={SITE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-nightline text-paper transition-colors hover:border-glow hover:bg-glow hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M5.2 3.5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM3.8 8.2h2.9v12.3H3.8zM9 8.2h2.8v1.7h.04a3.1 3.1 0 0 1 2.8-1.9c3 0 3.6 2 3.6 4.6v7.9h-2.9v-7c0-1.7 0-3.2-1.9-3.2s-2.2 1.5-2.2 3.1v7.1H9z" />
                  </svg>
                </a>
              ) : (
                // Placeholder until linkedinUrl is set in src/data/site.ts
                <span className="rounded border border-dashed border-sand/50 px-2 py-0.5 text-sand">
                  LinkedIn: {t(CONTACT.linkedinMissing)}
                </span>
              )}
            </li>
          </ul>

          <div className="text-center">
            <LiveClock className="mt-16 text-sand" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
