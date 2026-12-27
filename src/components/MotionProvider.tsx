"use client";

import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import { EASE } from "@/lib/motion";

export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domMax}>
      <MotionConfig transition={{ ease: EASE }}>{children}</MotionConfig>
    </LazyMotion>
  );
}
