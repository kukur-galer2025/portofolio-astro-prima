// Shared by the site and scripts/pdf-thumbs.mjs (plain JS so Node can import it directly).

/**
 * File name (without extension) of the preview for a PDF path or URL. Sanity file names are
 * content hashes, so replacing a file there also changes its key.
 * @param {string} src
 */
export const thumbKey = (src) =>
  src
    .split(/[\\/]/)
    .pop()
    .replace(/\.pdf$/i, "")
    .replace(/[^a-z0-9]+/gi, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
