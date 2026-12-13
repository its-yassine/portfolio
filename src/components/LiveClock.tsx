"use client";

import { useEffect, useState } from "react";
import { useT } from "@/context/LanguageContext";
import { CLOCK } from "@/data/content";

function timeIn(zone: string) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: zone,
  }).format(new Date());
}

/** Current time in Casablanca and Berlin, so a recruiter sees the overlap. */
export default function LiveClock({ className = "" }: { className?: string }) {
  const t = useT();
  const [now, setNow] = useState<{ ma: string; de: string } | null>(null);

  useEffect(() => {
    const tick = () => setNow({ ma: timeIn("Africa/Casablanca"), de: timeIn("Europe/Berlin") });
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${className}`}>
      <span>{t(CLOCK.label)}</span>
      <span aria-hidden="true"> — </span>
      <span className="tabular-nums">
        Casablanca {now?.ma ?? "--:--"}
        <span aria-hidden="true"> · </span>
        Berlin {now?.de ?? "--:--"}
      </span>
    </p>
  );
}
