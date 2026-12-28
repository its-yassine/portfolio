"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useT } from "@/context/LanguageContext";
import { HERO, RESUME_LABEL } from "@/data/content";
import { SITE } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Editorial hero: the complete wordmark sits in its own band above the portrait. */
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
          initial: { opacity: 0, y: 20, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.85, delay, ease: EASE },
        };

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#0E0E10]"
      style={{ ["--mx" as string]: 0, ["--my" as string]: 0, ["--sy" as string]: 0 }}
    >
      <h1 className="sr-only">Yassine El Mourabit</h1>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(55% 48% at 50% 49%, rgba(255,90,54,0.18) 0%, rgba(255,90,54,0.055) 48%, transparent 78%), radial-gradient(80% 60% at 50% 0%, rgba(255,255,255,0.045), transparent 70%)",
        }}
      />

      {/* The wordmark ends above the portrait's hairline on every breakpoint. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[5svh] z-0 flex select-none flex-col items-center text-center"
      >
        <span className="whitespace-nowrap bg-[linear-gradient(100deg,#85858B_0%,#E5E3DF_42%,#FF9A80_76%,#FF5A36_100%)] bg-clip-text font-display text-[clamp(4.2rem,13.8vw,11.5rem)] font-extrabold uppercase leading-[0.78] tracking-[0.015em] text-transparent">
          YASSINE
        </span>
        <span className="mt-1 whitespace-nowrap bg-[linear-gradient(100deg,#85858B_0%,#E5E3DF_42%,#FF9A80_76%,#FF5A36_100%)] bg-clip-text font-display text-[clamp(3.25rem,10.8vw,9rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.025em] text-transparent">
          EL MOURABIT
        </span>
      </div>

      <motion.div
        {...(reduce
          ? {}
          : {
              initial: { opacity: 0, filter: "blur(10px)", y: 24 },
              animate: { opacity: 1, filter: "blur(0px)", y: 0 },
              transition: { duration: 1.1, delay: 0.2, ease: EASE },
            })}
        className="pointer-events-none absolute inset-x-0 top-[36svh] md:top-[40svh] z-[1] flex justify-center"
      >
        <img
          src="/portrait.webp"
          alt={t(HERO.photoAlt)}
          width={1200}
          height={1165}
          fetchPriority="high"
          decoding="async"
          className="block h-[48svh] w-auto md:h-[44svh] max-w-[96vw] select-none object-contain object-top contrast-[1.04]"
          style={{
            transform:
              "translate3d(calc(var(--mx) * 7px), calc(var(--sy) * 0.08px + var(--my) * 4px), 0)",
            transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(to bottom, transparent 42%, rgba(14,14,16,0.04) 61%, rgba(14,14,16,0.76) 82%, #0E0E10 100%), radial-gradient(90% 70% at 50% 45%, transparent 54%, rgba(5,5,7,0.42) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto mt-auto flex w-full max-w-[90rem] flex-col items-center px-6 pb-[5svh] pt-[87svh] text-center md:px-10">
        <motion.p {...rise(0.22)} className="max-w-xl text-sm text-[#C6C3BF] md:text-base">
          {t(HERO.eyebrow)}
        </motion.p>

        <motion.div {...rise(0.36)} className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a href="#projects" className="pill whitespace-nowrap bg-[#F1EFEB] text-[#111114] hover:bg-white">
            {t(HERO.explore)} <span aria-hidden="true">↓</span>
          </a>
          {SITE.resumeUrl && (
            <a
              href={SITE.resumeUrl}
              download
              className="pill whitespace-nowrap border border-[#55545A] bg-[#17171B]/80 text-[#F5F4F0] hover:border-[#F5F4F0]"
            >
              {t(RESUME_LABEL)} <span aria-hidden="true">↓</span>
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
