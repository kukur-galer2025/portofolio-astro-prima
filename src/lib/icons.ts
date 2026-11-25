// Server-side (Astro) icon helpers. Svelte islands import individual icons + withClass instead,
// so the full icon set never reaches the browser bundle.
import * as lucide from "lucide-static";
import type { SimpleIcon } from "simple-icons";
import { withClass } from "./svg";

export type LucideName = keyof typeof lucide;

/** Lucide UI icon as an inline SVG string. Size/colour come from the passed classes. */
export function icon(name: LucideName, className = "h-4 w-4"): string {
  return withClass(lucide[name] as unknown as string, className);
}

/** Brand logo (simple-icons path data) as an inline SVG string. */
export function brand(si: Pick<SimpleIcon, "path" | "title">, className = "h-4 w-4"): string {
  return `<svg class="${className}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${si.path}"/></svg>`;
}

/** LinkedIn was removed from simple-icons; keep its mark here. */
export const linkedin = {
  title: "LinkedIn",
  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
};
