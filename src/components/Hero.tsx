"use client";

import { useEffect, useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useT } from "@/context/LanguageContext";
import { HERO, RESUME_LABEL, UI_LABELS } from "@/data/content";
import { SITE } from "@/data/site";
import { EASE } from "@/lib/motion";
import Magnetic from "./Magnetic";

/**
 * First screen. Layers, back to front: a flat paper-toned disc, the huge name,
 * then the portrait cut-out, so the lettering sits partly behind the head.
 * The portrait is monochrome; a small circle of full colour follows the cursor.
 * Mouse and scroll move the layers by slightly different amounts (parallax).
 */
export default function Hero() {
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion === false ? 56 : 0]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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

  // Position of the colour spotlight inside the portrait box
  const onPortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = portraitRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    box.style.setProperty("--px", `${e.clientX - r.left}px`);
    box.style.setProperty("--py", `${e.clientY - r.top}px`);
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative isolate overflow-hidden"
      style={{ ["--mx" as string]: 0, ["--my" as string]: 0, ["--sy" as string]: 0 }}
    >
      <div className="relative mx-auto flex min-h-[100svh] max-w-[88rem] flex-col px-6 pt-24 md:px-10 md:pt-28">
        {/* Disc behind everything (same box as the portrait, so it stays behind the head) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 z-0 hidden aspect-[1200/1165] lg:-right-[2vw] lg:block lg:w-[min(51%,100svh)]"
        >
          <div className="absolute left-1/2 top-[33%] aspect-square w-[64%] -translate-x-1/2 -translate-y-1/2">
            <div className="fade-up h-full w-full" style={{ ["--d" as string]: "0.2s" }}>
              <div
                className="h-full w-full rounded-full bg-[#E1DFDA]"
                style={{
                  transform:
                    "translate3d(calc(var(--mx) * -14px), calc(var(--sy) * 0.04px + var(--my) * -8px), 0)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Top line */}
        <div className="relative z-20 flex items-center justify-between">
          <m.p
            className="eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 12, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.58, delay: 0.04, ease: EASE }}
          >
            {t(HERO.eyebrow)}
          </m.p>
          <p className="eyebrow hidden items-center gap-3 sm:flex">
            <span className="flex items-center gap-2 text-ink">
              <span aria-hidden="true" className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
              {t(HERO.open)}
            </span>
            <span aria-hidden="true">·</span>
            {t(HERO.location)}
          </p>
        </div>

        {/* The name */}
        <m.div
          initial={reduceMotion ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.68, delay: 0.1, ease: EASE }}
        >
          <h1
            className="relative z-0 mt-8 font-serif text-[clamp(4.4rem,21vw,7.5rem)] leading-[0.86] tracking-[-0.025em] sm:text-[clamp(5rem,17vw,12rem)] lg:text-[clamp(7rem,min(15.2vw,27svh,13.7rem),22rem)]"
            style={{
              transform:
                "translate3d(calc(var(--mx) * -8px), calc(var(--sy) * -0.05px + var(--my) * -4px), 0)",
            }}
          >
            <span className="name-line">
              <span style={{ ["--d" as string]: "0.15s" }}>Yassine</span>
            </span>
            <span className="name-line">
              <span style={{ ["--d" as string]: "0.28s" }}>
                <em className="not-italic text-ink">El</em>{" "}
                <em className="text-accent">Mourabit</em>
              </span>
            </span>
          </h1>
        </m.div>

        {/* Portrait cut-out */}
        <m.div
          className="pointer-events-none relative z-10 -mt-[8vw] ml-auto w-[88%] sm:-mt-[1vw] sm:w-[70%] lg:pointer-events-auto lg:absolute lg:bottom-0 lg:-right-[2vw] lg:mt-0 lg:w-[min(51%,100svh)]"
          initial={reduceMotion ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.68, delay: 0.24, ease: EASE }}
        >
          <m.div style={{ y: portraitY }}>
            <div
              ref={portraitRef}
              onPointerMove={onPortraitMove}
              className="portrait-grain group max-lg:[-webkit-mask-image:linear-gradient(to_bottom,#000_80%,transparent)] max-lg:[mask-image:linear-gradient(to_bottom,#000_80%,transparent)] min-[1560px]:[-webkit-mask-image:linear-gradient(to_right,#000_80%,transparent_99%)] min-[1560px]:[mask-image:linear-gradient(to_right,#000_80%,transparent_99%)]"
              style={{
                transform:
                  "translate3d(calc(var(--mx) * 10px), calc(var(--sy) * 0.1px + var(--my) * 6px), 0)",
                willChange: "transform",
              }}
            >
              {/* Monochrome base */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/portrait.webp"
                alt={t(HERO.photoAlt)}
                width={1200}
                height={1165}
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full select-none grayscale-[0.95] contrast-[1.06] sepia-[0.12]"
              />
              {/* Colour layer, revealed only inside a circle around the cursor */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/portrait.webp"
                alt=""
                aria-hidden="true"
                width={1200}
                height={1165}
                decoding="async"
                className="pointer-events-none absolute inset-0 hidden h-full w-full select-none opacity-0 transition-opacity duration-500 [@media(hover:hover)]:block [@media(hover:hover)]:group-hover:opacity-100"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(circle 130px at var(--px, 50%) var(--py, 40%), #000 40%, transparent 100%)",
                  maskImage:
                    "radial-gradient(circle 130px at var(--px, 50%) var(--py, 40%), #000 40%, transparent 100%)",
                }}
              />
            </div>
          </m.div>
        </m.div>

        {/* Intro and links */}
        <m.div
          className="relative z-20 mt-8 max-w-md pb-10 lg:mt-auto lg:pb-12 lg:pt-8"
          initial={reduceMotion ? false : { opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.62, delay: 0.32, ease: EASE }}
        >
          <p className="text-base leading-relaxed text-ink/80 md:text-[17px]">{t(HERO.intro)}</p>

          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <span>{t(HERO.focusLabel)}</span>
            <span aria-hidden="true">—</span>
            {HERO.focus.map((f, i) => (
              <span key={f}>
                {f}
                {i < HERO.focus.length - 1 && <span aria-hidden="true"> ·</span>}
              </span>
            ))}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Magnetic>
              <a href="#projects" className="pill bg-ink text-paper hover:bg-accent">
                {t(HERO.explore)} <span aria-hidden="true">↓</span>
              </a>
            </Magnetic>
            {SITE.resumeUrl && (
              <a href={SITE.resumeUrl} download className="link text-sm">
                {t(RESUME_LABEL)} ↓
              </a>
            )}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={SITE.githubUrl} target="_blank" rel="noopener noreferrer" className="link text-sm">
              GitHub ↗<span className="sr-only"> {t(UI_LABELS.newTab)}</span>
            </a>
            {SITE.linkedinUrl && (
              <a href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="link text-sm">
                LinkedIn ↗<span className="sr-only"> {t(UI_LABELS.newTab)}</span>
              </a>
            )}
            <a href={`mailto:${SITE.email}`} className="link text-sm">
              {t(UI_LABELS.email)}
            </a>
          </div>
        </m.div>
      </div>
    </section>
  );
}
