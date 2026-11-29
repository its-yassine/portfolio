"use client";

import { useState } from "react";
import { useT } from "@/context/LanguageContext";
import { CONTACT } from "@/data/content";
import { SITE } from "@/data/site";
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
    <section id="contact" className="scroll-mt-16 border-t border-line py-28 md:py-44">
      <div className="mx-auto grid max-w-[88rem] gap-12 px-6 md:px-10 lg:grid-cols-12 lg:gap-x-10">
        <p className="eyebrow lg:col-span-3">05 — {t(CONTACT.label)}</p>

        <Reveal className="lg:col-span-9">
          <h2 className="font-serif text-[clamp(3rem,6.4vw,6.25rem)] leading-[0.97] tracking-[-0.02em]">
            <RevealHeading>
              {t(CONTACT.title.pre)}
              <em>{t(CONTACT.title.em)}</em>
            </RevealHeading>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/80 md:text-lg">
            {t(CONTACT.message)}
          </p>

          {/* Email: big, with a copy button */}
          <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={`mailto:${SITE.email}`}
              className="link break-all font-serif text-[clamp(1.8rem,4vw,3.75rem)] leading-tight"
            >
              {SITE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-ink"
            >
              {copied ? t(CONTACT.copied) : t(CONTACT.copy)}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? t(CONTACT.copied) : ""}
            </span>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <li>
              <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" className="link">
                GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              {SITE.linkedinUrl ? (
                <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="link">
                  LinkedIn ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                // Placeholder until linkedinUrl is set in src/data/site.ts
                <span className="rounded border border-dashed border-muted/50 px-2 py-0.5 text-muted">
                  LinkedIn: {t(CONTACT.linkedinMissing)}
                </span>
              )}
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
