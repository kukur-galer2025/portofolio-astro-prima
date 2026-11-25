// Bilingual helpers. Indonesian is the default language at "/", English lives under "/en".
// Text that differs per language is written as { id, en }; text that is the same in both
// (names, tech terms) stays a plain string.

export const LANGS = ["id", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "id";

/** Localised text: a plain string (same in every language) or one string per language. */
export type L = string | { id: string; en: string };

export const tr = (value: L, lang: Lang): string => (typeof value === "string" ? value : value[lang]);

/** Picks the value for the current language from { id, en }. */
export const pick = <T>(lang: Lang, values: { id: T; en: T }): T => values[lang];

export function getLang(url: URL): Lang {
  return url.pathname === "/en" || url.pathname.startsWith("/en/") ? "en" : "id";
}

/** Path without the language prefix, e.g. "/en/about" → "/about". */
export function stripLang(pathname: string): string {
  const p = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  return p.length > 1 ? p.replace(/\/$/, "") : p;
}

/** Internal link for a language: localize("/about", "en") → "/en/about". */
export function localize(path: string, lang: Lang): string {
  if (lang === DEFAULT_LANG || !path.startsWith("/")) return path;
  return path === "/" ? "/en" : `/en${path}`;
}

/** Same page in another language. */
export const switchLang = (url: URL, lang: Lang) => localize(stripLang(url.pathname), lang);

/** getStaticPaths for pages under src/pages/[...lang]/ ("/x" and "/en/x"). */
export const langPaths = () => LANGS.map((lang) => ({ params: { lang: lang === DEFAULT_LANG ? undefined : lang } }));

export const htmlLang = (lang: Lang) => lang;
export const ogLocale = (lang: Lang) => (lang === "id" ? "id_ID" : "en_US");
