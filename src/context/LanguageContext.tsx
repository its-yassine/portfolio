"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "en" | "de";
/** A piece of text in both languages. */
export type Text = { en: string; de: string };

const LanguageContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

/**
 * Keeps the selected language (EN / DE) for the whole site.
 * Priority: saved choice → German browser → English.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "de") {
        setLangState(saved);
        return;
      }
    } catch {
      /* storage not available, ignore */
    }
    if (navigator.language?.toLowerCase().startsWith("de")) setLangState("de");
  }, []);

  // Keep <html lang="…"> correct for screen readers and search engines
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);

/** Returns a function that picks the text of the current language: t({ en, de }) */
export function useT() {
  const { lang } = useLang();
  return (text: Text) => text[lang];
}
