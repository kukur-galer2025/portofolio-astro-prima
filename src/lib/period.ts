// Work-period helpers for "YYYY-MM" (or just "YYYY") strings, formatted the way LinkedIn does
// ("Jul 2026 – Saat ini · 5 bln" / "Jul 2026 – Present · 5 mos"). Months are counted inclusively.
// Durations of ongoing roles are computed at build time.
import type { Lang } from "../i18n";

const MONTHS = {
  id: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
const WORDS = {
  id: { present: "Saat ini", yr: () => "thn", mo: () => "bln" },
  en: { present: "Present", yr: (n: number) => (n === 1 ? "yr" : "yrs"), mo: (n: number) => (n === 1 ? "mo" : "mos") },
};

function parse(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return { y, m };
}

function today() {
  const d = new Date();
  return { y: d.getFullYear(), m: d.getMonth() + 1 };
}

export function formatMonth(ym: string, lang: Lang = "id"): string {
  const { y, m } = parse(ym);
  return m ? `${MONTHS[lang][m - 1]} ${y}` : String(y);
}

export function monthsBetween(start: string, end?: string): number {
  const a = parse(start);
  const b = end ? parse(end) : today();
  return Math.max(1, (b.y - a.y) * 12 + (b.m - a.m) + 1);
}

export function formatDuration(months: number, lang: Lang = "id"): string {
  const w = WORDS[lang];
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} ${w.yr(y)}`, m && `${m} ${w.mo(m)}`].filter(Boolean).join(" ");
}

export function formatPeriod(start: string, end: string | undefined, lang: Lang = "id"): string {
  return `${formatMonth(start, lang)} – ${end ? formatMonth(end, lang) : WORDS[lang].present}`;
}

/** 39 → "3 tahun 3 bulan" / "3 years 3 months" */
export function formatDurationLong(months: number, lang: Lang = "id"): string {
  const unit = (n: number, id: string, en: string) => (n ? `${n} ${lang === "id" ? id : n === 1 ? en : `${en}s`}` : "");
  return [unit(Math.floor(months / 12), "tahun", "year"), unit(months % 12, "bulan", "month")].filter(Boolean).join(" ");
}

/** "1 thn 4 bln"; empty when a date has no month, since the length isn't known then. */
export function durationBetween(start: string, end: string | undefined, lang: Lang = "id"): string {
  return [start, end].some((d) => d && !d.includes("-")) ? "" : formatDuration(monthsBetween(start, end), lang);
}

/** "Jul 2026 – Saat ini · 5 bln" */
export function periodWithDuration(start: string, end: string | undefined, lang: Lang = "id"): string {
  const period = start === end ? formatMonth(start, lang) : formatPeriod(start, end, lang);
  return [period, durationBetween(start, end, lang)].filter(Boolean).join(" · ");
}

/** "2026-08-01" → "01 Agt 2026" / "01 Aug 2026"; "2026" stays "2026". */
export function formatDate(iso: string, lang: Lang = "id"): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!m) return String(y);
  if (!d) return `${MONTHS[lang][m - 1]} ${y}`;
  return `${String(d).padStart(2, "0")} ${MONTHS[lang][m - 1]} ${y}`;
}
