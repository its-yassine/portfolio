"use client";

import { useT } from "@/context/LanguageContext";
import { FOOTER } from "@/data/content";
import { SITE } from "@/data/site";

export default function Footer() {
  const t = useT();

  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-[88rem] flex-col gap-3 px-6 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          ©{" "}
          {/* Runs in the visitor's browser, so the year is always current */}
          <span suppressHydrationWarning>{new Date().getFullYear()}</span> {SITE.name} ·{" "}
          {t(FOOTER.tagline)}
        </p>
        <a href="#home" className="link w-fit">
          {t(FOOTER.top)} ↑
        </a>
      </div>
    </footer>
  );
}
