// sitemap.xml with both language versions of every page linked as alternates.
import type { APIRoute } from "astro";
import { LANGS, localize } from "../i18n";

const PAGES = ["/", "/about", "/projects", "/achievements", "/volunteer", "/leadership", "/services", "/contact", "/cv"];

export const GET: APIRoute = ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const urls = PAGES.flatMap((page) =>
    LANGS.map(
      (lang) => `  <url>
    <loc>${abs(localize(page, lang))}</loc>
${LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(localize(page, l))}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(page)}"/>
  </url>`
    )
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
