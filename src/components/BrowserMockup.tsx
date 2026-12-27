"use client";

import { useEffect, useState } from "react";
import type { MockupKind } from "@/data/content";
import SafeImage from "./SafeImage";

/**
 * A drawn browser window for each app (an illustration, not a screenshot).
 * While `active` (hovered or focused) the preview plays a small loop that
 * hints at what the app does. Set `screenshot` on a project to show a real
 * image instead.
 */
export default function BrowserMockup({
  kind,
  host,
  screenshot,
  active = false,
}: {
  kind: MockupKind;
  host: string;
  screenshot?: string;
  active?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-lg border border-line/90 bg-card shadow-[0_28px_64px_-44px_rgba(60,58,54,0.24)] transition-[border-color,box-shadow] duration-700 ease-editorial group-hover/preview:border-muted/45 group-hover/preview:shadow-[0_34px_72px_-46px_rgba(60,58,54,0.3)]"
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
          <span className="h-2 w-2 rounded-full bg-line" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded bg-paper px-3 py-1 text-center font-mono text-[10px] text-muted">
          {host}
        </div>
      </div>

      <div
        className={`overflow-hidden ${
          kind === "invoice" ? "aspect-[16/10]" : "aspect-[16/10] lg:aspect-[2/1]"
        }`}
      >
        <div className="h-full w-full transition-transform duration-700 ease-editorial group-hover/preview:scale-[1.03] group-focus-visible/preview:scale-[1.03]">
          <SafeImage
            src={screenshot ?? ""}
            alt=""
            className="h-full w-full object-cover object-top"
            fallback={
              <div className="h-full p-4 text-[10px] leading-4 text-muted sm:p-6 sm:text-xs sm:leading-5 lg:p-8 lg:text-sm lg:leading-6">
                {kind === "invoice" && <Invoice active={active} />}
                {kind === "tracker" && <Tracker active={active} />}
                {kind === "explorer" && <Explorer active={active} />}
                {kind === "api" && <ApiResponse active={active} />}
              </div>
            }
          />
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, tick }: { label: string; value: string; tick?: boolean }) {
  return (
    <div>
      <p className="mb-0.5">{label}</p>
      <div className="rounded border border-line bg-paper/60 px-2 py-1 text-ink">
        <span key={tick ? value : "static"} className={tick ? "tick inline-block" : "inline-block"}>
          {value}
        </span>
      </div>
    </div>
  );
}

const fmt = (n: number) =>
  n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

/** Cycles through the three MwSt. rates while active. */
function Invoice({ active }: { active: boolean }) {
  const rates = [19, 7, 0];
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!active) {
      setI(0);
      return;
    }
    const id = setInterval(() => setI((v) => (v + 1) % rates.length), 1400);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const rate = rates[i];
  const net = 100;
  const vat = (net * rate) / 100;

  return (
    <div className="grid h-full grid-cols-[0.8fr_1fr] gap-4 sm:gap-6">
      <div className="space-y-2.5 sm:space-y-3">
        <Field label="Kunde" value="Muster GmbH" />
        <Field label="Leistung" value="Beratung" />
        <div className="grid grid-cols-2 gap-2">
          <Field label="Netto" value={fmt(net)} />
          <Field label="MwSt." value={`${rate} %`} tick />
        </div>
        <div className="inline-block rounded-full bg-ink px-3 py-1 text-paper">Rechnung erstellen</div>
      </div>
      <div className="rounded border border-line bg-white p-3 text-ink shadow-sm sm:p-4">
        <div className="flex justify-between font-medium">
          <span className="font-serif text-base sm:text-xl">Rechnung</span>
          <span className="text-muted">Nr. 0001</span>
        </div>
        <div className="mt-3 space-y-1 border-t border-line pt-2 text-muted sm:mt-4">
          <div className="flex justify-between">
            <span>Netto</span>
            <span>{fmt(net)}</span>
          </div>
          <div key={rate} className="tick flex justify-between">
            <span>MwSt. {rate} %{rate === 0 ? " · § 19 UStG" : ""}</span>
            <span>{fmt(vat)}</span>
          </div>
        </div>
        <div className="mt-2 flex justify-between border-t border-ink pt-2 font-medium text-ink">
          <span>Brutto</span>
          <span key={rate} className="tick">
            {fmt(net + vat)}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Moves a highlight down the application list while active. */
function Tracker({ active }: { active: boolean }) {
  const rows: [string, string, string, string][] = [
    ["Company A", "Berlin", "Interview", "bg-accent text-paper"],
    ["Company B", "München", "Applied", "bg-line text-ink"],
    ["Company C", "Hamburg", "Applied", "bg-line text-ink"],
    ["Company D", "Köln", "Draft", "border border-line text-muted"],
    ["Company E", "Frankfurt", "Applied", "bg-line text-ink"],
  ];
  const [hi, setHi] = useState(-1);
  const visibleRows = 4;

  useEffect(() => {
    if (!active) {
      setHi(-1);
      return;
    }
    setHi(0);
    const id = setInterval(() => setHi((v) => (v + 1) % visibleRows), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between sm:mb-4">
        <span className="font-serif text-base text-ink sm:text-xl">Applications</span>
        <span className="rounded-full bg-ink px-3 py-0.5 text-paper">+ New</span>
      </div>
      <div className="grid grid-cols-[1.2fr_1fr_0.9fr] border-b border-line px-2 pb-1 text-muted">
        <span>Company</span>
        <span>City</span>
        <span>Stage</span>
      </div>
      {rows.map(([c, city, stage, chip], idx) => (
        <div
          key={c}
          className={`grid-cols-[1.2fr_1fr_0.9fr] items-center border-b border-line px-2 py-1.5 text-ink transition-colors duration-300 sm:py-2 lg:py-2.5 ${
            idx === 4 ? "hidden lg:grid" : "grid"
          } ${hi === idx ? "bg-paper" : ""}`}
        >
          <span>{c}</span>
          <span className="text-muted">{city}</span>
          <span>
            <span className={`rounded-full px-2 py-0.5 ${chip}`}>{stage}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/** Language bars grow in again each time the preview becomes active. */
function Explorer({ active }: { active: boolean }) {
  const langs: [string, number][] = [
    ["Python", 86],
    ["SQL", 44],
    ["HTML", 28],
    ["CSS", 18],
  ];
  return (
    <div className="flex h-full flex-col gap-3 sm:gap-4">
      <div className="flex items-center gap-2 rounded border border-line bg-paper/60 px-3 py-1.5 text-ink">
        <span className="text-muted">⌕</span> its-yassine
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["Repositories", "Languages", "Stars"].map((l) => (
          <div key={l} className="rounded border border-line p-2">
            <p>{l}</p>
            <div className="mt-1.5 h-2 w-8 rounded-sm bg-line" />
          </div>
        ))}
      </div>
      <div key={active ? "on" : "off"} className="space-y-1.5 sm:space-y-2 lg:space-y-3">
        {langs.map(([n, w], i) => (
          <div key={n} className="flex items-center gap-2">
            <span className="w-12 shrink-0">{n}</span>
            <span
              className={`h-2 rounded-sm ${active ? "grow" : ""} ${i === 0 ? "bg-accent" : "bg-line"}`}
              style={{ width: `${w}%`, ["--d" as string]: `${i * 0.08}s` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1 hidden border-t border-line pt-3 lg:block">
        {["German-Invoice-Generator", "Ausbildung-Tracker", "GitHub-Repository-Explorer"].map((r) => (
          <div key={r} className="flex items-center justify-between border-b border-line py-2 text-ink">
            <span>{r}</span>
            <span className="rounded-full border border-line px-2 py-0.5 text-xs text-muted">Python</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Highlights one line of a JSON answer at a time while active. */
function ApiResponse({ active }: { active: boolean }) {
  const lines = [
    '{ "driver_id": "max_verstappen",',
    '  "given_name": "Max",',
    '  "family_name": "Verstappen",',
    '  "nationality": "Dutch",',
    '  "wins": 43 }',
  ];
  const [hi, setHi] = useState(-1);

  useEffect(() => {
    if (!active) {
      setHi(-1);
      return;
    }
    setHi(0);
    const id = setInterval(() => setHi((v) => (v + 1) % lines.length), 700);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-center gap-2 sm:mb-4">
        <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-paper">GET</span>
        <span className="min-w-0 truncate font-mono text-ink">/drivers/max_verstappen</span>
      </div>
      <div className="flex-1 overflow-hidden rounded border border-line bg-paper/60 p-3 font-mono text-ink">
        {lines.map((l, idx) => (
          <div
            key={idx}
            className={`whitespace-pre transition-colors duration-300 ${hi === idx ? "bg-line" : ""}`}
          >
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}
