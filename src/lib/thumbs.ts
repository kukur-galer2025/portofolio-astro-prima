import type { ImageMetadata } from "astro";
import { thumbKey } from "./thumbKey.js";

const files = import.meta.glob<{ default: ImageMetadata }>("../assets/thumbs/*.webp", { eager: true });

/** Static preview of a PDF's first page, made by `npm run thumbs`. Undefined if it hasn't been generated yet. */
export const pdfThumb = (src: string): string | undefined => files[`../assets/thumbs/${thumbKey(src)}.webp`]?.default.src;
