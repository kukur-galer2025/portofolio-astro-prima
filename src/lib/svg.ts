/** Sets the class on a raw lucide-static SVG string and drops its fixed 24px size. */
export function withClass(svg: string, className = "h-4 w-4"): string {
  return svg
    .replace(/class="[^"]*"/, `class="${className}" aria-hidden="true"`)
    .replace(/\s+width="24"\s+height="24"/, "");
}
