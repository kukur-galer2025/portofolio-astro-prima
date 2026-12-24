// Certificate search: words in any order, common synonyms (js → JavaScript, jaringan → networking),
// best matches first, and close spellings when nothing matches exactly. Runs in the browser.

export type Searchable = { title: string; issuer?: string; category?: string };
export type SearchResult<T> = {
  items: T[];
  /** True when nothing matched as typed and the items are only close spellings. */
  fuzzy: boolean;
};

/** Other ways the same thing is written, in either language. Keys and values are normalised text. */
const SYNONYMS: Record<string, string[]> = {
  js: ["javascript"],
  ai: ["artificial intelligence", "chatgpt", "prompt engineering"],
  kecerdasan: ["ai", "artificial intelligence"],
  buatan: ["ai", "artificial intelligence"],
  gpt: ["chatgpt"],
  db: ["database", "sql"],
  basis: ["database"],
  jaringan: ["network", "networking", "ccna"],
  network: ["jaringan"],
  networking: ["jaringan"],
  jarkom: ["jaringan komputer", "network", "networking"],
  keamanan: ["security"],
  security: ["protections"],
  android: ["kotlin"],
  mobile: ["android", "flutter", "kotlin"],
  design: ["desain"],
  magang: ["pkl", "praktik kerja lapangan"],
  internship: ["pkl", "praktik kerja lapangan"],
  olahraga: ["futsal"],
  wirausaha: ["kewirausahaan"],
  bisnis: ["kewirausahaan"],
  desain: ["design"],
  proyek: ["project"],
  manajemen: ["management"],
  pm: ["project management"],
  bahasa: ["english"],
  inggris: ["english"],
  english: ["toep"],
  toefl: ["toep"],
  tpa: ["tpda"],
  matematika: ["olimpiade matematika"],
  math: ["matematika"],
  lomba: ["olimpiade", "medali", "finalis"],
  graduate: ["lulusan"],
  juara: ["medali", "peringkat"],
  penghargaan: ["prestasi"],
  award: ["prestasi"],
  awards: ["prestasi"],
  karir: ["career", "job"],
  karier: ["karir", "job"],
  career: ["karir", "job"],
};

export const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9+#]+/g, " ")
    .trim();

/** How well a term fits a text: 3 = whole word, 2 = start of a word, 1 = inside a word, 0 = no match. */
function fit(term: string, text: string): number {
  const padded = ` ${text} `;
  if (padded.includes(` ${term} `)) return 3;
  if (padded.includes(` ${term}`)) return 2;
  // Short terms such as "ai" would otherwise match inside unrelated words ("training").
  return term.length >= 3 && text.includes(term) ? 1 : 0;
}

/** Edit distance, counting two swapped neighbouring letters as one edit. */
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

function isClose(term: string, text: string): boolean {
  if (term.length < 4) return false;
  const allowed = term.length >= 8 ? 2 : 1;
  return text.split(" ").some((word) => Math.abs(word.length - term.length) <= allowed && distance(term, word) <= allowed);
}

/** Builds the search function once per list; `categoryLabel` lets a translated category match too. */
export function createSearch<T extends Searchable>(items: T[], categoryLabel: (category: string) => string = (c) => c) {
  const index = items.map((item) => {
    const category = item.category ?? "";
    return { item, title: normalize(item.title), issuer: normalize(item.issuer ?? ""), category: normalize(`${category} ${categoryLabel(category)}`) };
  });
  type Entry = (typeof index)[number];

  function score(entry: Entry, term: string, fuzzy: boolean): number {
    const direct = Math.max(fit(term, entry.title) * 10, fit(term, entry.issuer) * 4, fit(term, entry.category) * 3);
    if (direct) return direct;
    for (const alt of SYNONYMS[term] ?? []) {
      if (fit(alt, entry.title) >= 2) return 8;
      if (fit(alt, entry.category) >= 2) return 2;
    }
    if (fuzzy && isClose(term, `${entry.title} ${entry.issuer} ${entry.category}`)) return 1;
    return 0;
  }

  function run(query: string, fuzzy: boolean): T[] {
    const terms = query.split(" ");
    return index
      .map((entry, order) => {
        let total = 0;
        for (const term of terms) {
          const s = score(entry, term, fuzzy);
          if (!s) return { entry, order, total: 0 };
          total += s;
        }
        if (terms.length > 1 && entry.title.includes(query)) total += 20;
        if (entry.title.startsWith(query)) total += 5;
        return { entry, order, total };
      })
      .filter((r) => r.total > 0)
      .sort((a, b) => b.total - a.total || a.order - b.order)
      .map((r) => r.entry.item);
  }

  return (query: string): SearchResult<T> => {
    const q = normalize(query);
    if (!q) return { items, fuzzy: false };
    const exact = run(q, false);
    if (exact.length) return { items: exact, fuzzy: false };
    const close = run(q, true);
    return { items: close, fuzzy: close.length > 0 };
  };
}

/** Splits a title into parts, marking the ones the visitor typed. */
export function highlight(title: string, query: string): { text: string; hit: boolean }[] {
  const terms = normalize(query).split(" ").filter(Boolean);
  if (!terms.length) return [{ text: title, hit: false }];
  const pattern = terms
    .sort((a, b) => b.length - a.length)
    .map((term) => {
      const escaped = term.replace(/[+#]/g, "\\$&");
      return term.length >= 3 ? escaped : `(?<![a-z0-9])${escaped}`;
    })
    .join("|");
  return title
    .split(new RegExp(`(${pattern})`, "gi"))
    .map((text, i) => ({ text, hit: i % 2 === 1 }))
    .filter((part) => part.text);
}
