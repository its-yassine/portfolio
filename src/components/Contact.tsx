"use client";

import { useState } from "react";
import { useT } from "@/context/LanguageContext";
import { CONTACT, RESUME_LABEL, UI_LABELS } from "@/data/content";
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
    <section id="contact" data-dark="" className="scroll-mt-16 bg-[#F2F0EC] py-28 text-[#111114] md:py-44">
      <div className="mx-auto max-w-[88rem] px-6 md:px-10">
        <p className="eyebrow !text-sand text-center">05 — {t(CONTACT.label)}</p>

        <h2 className="mx-auto mt-8 max-w-5xl text-center font-serif text-[clamp(3.2rem,8.4vw,8.6rem)] leading-[0.93] tracking-[-0.02em]">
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
              className="break-all font-serif text-[clamp(1.7rem,4.4vw,4.4rem)] leading-tight underline decoration-nightline decoration-1 underline-offset-[10px] transition-colors hover:text-glow hover:decoration-glow"
            >
              {SITE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="rounded-full border border-nightline px-4 py-1.5 text-sm transition-colors hover:border-paper"
            >
              {copied ? t(CONTACT.copied) : t(CONTACT.copy)}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? t(CONTACT.copied) : ""}
            </span>
          </div>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm">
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
                className="underline decoration-sand/50 underline-offset-[5px] transition-colors hover:text-glow hover:decoration-glow"
              >
                GitHub ↗<span className="sr-only"> {t(UI_LABELS.newTab)}</span>
              </a>
            </li>
            <li>
              {SITE.linkedinUrl ? (
                <a
                  href={SITE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-sand/50 underline-offset-[5px] transition-colors hover:text-glow hover:decoration-glow"
                >
                  LinkedIn ↗<span className="sr-only"> {t(UI_LABELS.newTab)}</span>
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
