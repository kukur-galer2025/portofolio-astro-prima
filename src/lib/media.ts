// Tiny helpers shared by server pages and client islands (no heavy imports here).

export const IMAGE_URL_RE = /\.(jpe?g|png|gif|webp|avif)$/i;

export const isImageUrl = (url?: string) => (url ? IMAGE_URL_RE.test(url.split("?")[0]) : false);
