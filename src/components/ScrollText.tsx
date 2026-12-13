"use client";

import { useEffect, useRef } from "react";

export type TextPart = { text: string; em?: boolean };

/**
 * Large statement whose words go from faint to full ink while the section
 * scrolls through the screen. Without JavaScript, or with reduced motion,
 * all words are simply fully visible.
 */
export default function ScrollText({
  parts,
  className = "",
}: {
  parts: TextPart[];
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);

  // Each word keeps its trailing space, so text from different parts joins correctly
  const words = parts.flatMap((part) =>
    (part.text.match(/\S+\s*/g) ?? []).map((w) => ({ w, em: !!part.em }))
  );

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>(".fw"));
    root.classList.add("armed");

    let raf = 0;
    let shown = -1;
    const update = () => {
      const r = root.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.82;
      const end = vh * 0.4;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height)));
      const count = Math.round(p * nodes.length);
      if (count === shown) return;
      shown = count;
      nodes.forEach((n, i) => n.classList.toggle("on", i < count));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
      root.classList.remove("armed");
    };
  }, [parts]);

  return (
    <p ref={ref} className={`fill-text ${className}`}>
      {words.map((x, i) => (
        <span key={i} className={`fw ${x.em ? "italic text-accent" : ""}`}>
          {x.w}
        </span>
      ))}
    </p>
  );
}
