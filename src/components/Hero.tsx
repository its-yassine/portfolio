"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useT } from "@/context/LanguageContext";
import { HERO, RESUME_LABEL } from "@/data/content";
import { SITE } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Full-bleed first screen. Back to front: matte black with one warm glow, the full
 * name as a giant wordmark, the portrait cut-out in front of it, a veil that darkens
 * the bottom, then the subtitle and buttons below the chin. The name is visible only
 * once (the wordmark); a visually hidden h1 keeps it for screen readers.
 */
export default function Hero() {
  const t = useT();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--sy", String(Math.min(window.scrollY, window.innerHeight)));
      });
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
      el.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5) * 2));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28, filter: "blur(8px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 1, delay, ease: EASE },
        };

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-paper"
      style={{ ["--mx" as string]: 0, ["--my" as string]: 0, ["--sy" as string]: 0 }}
    >
      {/* Visually hidden heading keeps the name available to screen readers */}
      <h1 className="sr-only">Yassine El Mourabit</h1>

      {/* Atmosphere: one warm glow behind the head, no hard shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 38%, rgba(255,90,54,0.16) 0%, rgba(255,90,54,0.04) 45%, transparent 75%)",
        }}
      />

      {/* Decorative full-name wordmark, behind the portrait (hidden from screen readers) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[6svh] flex select-none flex-col items-center md:top-[5svh]">
        <span className="whitespace-nowrap bg-[linear-gradient(90deg,#8C8A85_0%,#F5F4F0_42%,#FF8F73_78%,#FF5A36_100%)] bg-clip-text font-display text-[clamp(4.2rem,12vw,11rem)] font-extrabold uppercase leading-[0.82] tracking-[0.04em] text-transparent">
          YASSINE
        </span>
        <span className="whitespace-nowrap bg-[linear-gradient(90deg,#8C8A85_0%,#F5F4F0_42%,#FF8F73_78%,#FF5A36_100%)] bg-clip-text font-display text-[clamp(4.2rem,12vw,11rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.02em] text-transparent">
          EL MOURABIT
        </span>
      </div>

      {/* Portrait cut-out, centred, in front of the wordmark */}
      <motion.div
        {...(reduce
          ? {}
          : {
              initial: { opacity: 0, filter: "blur(12px)", y: 40 },
              animate: { opacity: 1, filter: "blur(0px)", y: 0 },
              transition: { duration: 1.3, delay: 0.25, ease: EASE },
            })}
        className="pointer-events-none absolute inset-x-0 top-[20svh] z-[1] flex justify-center sm:top-[26svh] md:top-[38svh]"
      >
        <img
          src="/portrait.webp"
          alt={t(HERO.photoAlt)}
          width={1200}
          height={1165}
          fetchPriority="high"
          decoding="async"
          className="block h-[58svh] w-auto max-w-none select-none object-contain grayscale-[0.2] contrast-[1.05] sm:h-[60svh] md:h-[55svh]"
          style={{
            transform:
              "translate3d(calc(var(--mx) * 10px), calc(var(--sy) * 0.12px + var(--my) * 6px), 0)",
            transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </motion.div>

      {/* Veil: darkens the lower half and the edges so text sits on black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(90% 75% at 50% 45%, transparent 55%, rgba(10,10,10,0.7) 100%), linear-gradient(to top, #0A0A0A 8%, rgba(10,10,10,0.72) 38%, rgba(10,10,10,0.1) 70%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[90rem] flex-1 flex-col items-center justify-end px-6 pb-16 pt-28 text-center md:px-10 md:pb-20">
        <motion.p {...rise(0.22)} className="max-w-xl text-base text-ink/80 md:text-lg">
          {t(HERO.eyebrow)}
        </motion.p>

        <motion.div {...rise(0.36)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="pill whitespace-nowrap bg-ink text-paper hover:bg-muted">
            {t(HERO.explore)} <span aria-hidden="true">↓</span>
          </a>
          {SITE.resumeUrl && (
            <a
              href={SITE.resumeUrl}
              download
              className="pill whitespace-nowrap border border-line text-ink hover:border-ink"
            >
              {t(RESUME_LABEL)} <span aria-hidden="true">↓</span>
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
