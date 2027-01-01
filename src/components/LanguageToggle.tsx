"use client";

import { useLang, type Lang } from "@/context/LanguageContext";

const OPTIONS: { value: Lang; label: string; full: string }[] = [
  { value: "en", label: "EN", full: "English" },
  { value: "de", label: "DE", full: "Deutsch" },
];

/** Small EN / DE switch for the navbar. */
export default function LanguageToggle({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();

  return (
    <div role="group" aria-label="Language / Sprache" className="flex items-center gap-1 font-mono text-[11px]">
      {OPTIONS.map((o, i) => (
        <span key={o.value} className="flex items-center gap-1">
          {i > 0 && (
            <span aria-hidden="true" className={dark ? "text-nightline" : "text-line"}>
              /
            </span>
          )}
          <button
            type="button"
            lang={o.value}
            aria-pressed={lang === o.value}
            aria-label={o.full}
            onClick={() => setLang(o.value)}
            className={`min-h-11 min-w-8 px-1.5 tracking-wider transition-colors ${
              lang === o.value
                ? `${dark ? "text-paper" : "text-ink"} underline underline-offset-4`
                : dark
                  ? "text-sand hover:text-paper"
                  : "text-muted hover:text-ink"
            }`}
          >
            {o.label}
          </button>
        </span>
      ))}
    </div>
  );
}
