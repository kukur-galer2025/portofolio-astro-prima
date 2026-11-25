// Tiny helpers shared by server pages and client islands (no heavy imports here).

export const IMAGE_URL_RE = /\.(jpe?g|png|gif|webp|avif)$/i;

export const isImageUrl = (url?: string) => (url ? IMAGE_URL_RE.test(url.split("?")[0]) : false);

/**
 * Whether inline PDF previews (iframes) are worth rendering. False on most phones
 * (Android Chrome can't render PDFs inline, some browsers download them instead).
 */
export const canPreviewPdf = () => typeof navigator !== "undefined" && navigator.pdfViewerEnabled === true;
