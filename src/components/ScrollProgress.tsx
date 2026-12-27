"use client";

import { m, useReducedMotion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();

  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-muted/70"
      style={{ scaleX: reduceMotion ? 0 : scrollYProgress }}
    />
  );
}
