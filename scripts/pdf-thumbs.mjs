/**
 * Membuat gambar pratinjau (WebP) halaman pertama setiap PDF sertifikat, supaya halaman tidak
 * perlu memuat PDF viewer. Jalankan `npm run thumbs` setelah menambah sertifikat PDF.
 * Hanya yang belum ada yang dibuat. Butuh `pdftoppm` (Poppler, sudah termasuk di Git for Windows).
 */
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { createClient } from "@sanity/client";
import sharp from "sharp";
import { hiddenCertificates } from "../src/data/certificates.ts";
import { thumbKey } from "../src/lib/thumbKey.js";

const run = promisify(execFile);
const OUT = "src/assets/thumbs";
const GIT_POPPLER = "C:/Program Files/Git/mingw64/bin/pdftoppm.exe";
const pdftoppm = existsSync(GIT_POPPLER) ? GIT_POPPLER : "pdftoppm";

const sanity = createClient({ projectId: "ijthr5am", dataset: "production", apiVersion: "2026-09-26", useCdn: false });
const certs = await sanity.fetch(`*[_type == "certificate"]{_id, "u": coalesce(file.asset->url, image.asset->url)}`);
const remote = certs.filter((c) => !hiddenCertificates.has(c._id)).map((c) => c.u);
const local = ["public/sertifikat", "public/panitia"].flatMap((dir) => readdirSync(dir).map((f) => join(dir, f)));

mkdirSync(OUT, { recursive: true });
const todo = [...remote.filter(Boolean), ...local].filter(
  (src) => /\.pdf$/i.test(src) && !existsSync(join(OUT, `${thumbKey(src)}.webp`))
);
const tmp = mkdtempSync(join(tmpdir(), "thumbs-"));
let failed = 0;

async function make(src) {
  const key = thumbKey(src);
  let file = src;
  if (/^https:/.test(src)) {
    const res = await fetch(src, { signal: AbortSignal.timeout(30_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    file = join(tmp, `${key}.pdf`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  const page = join(tmp, key);
  await run(pdftoppm, ["-f", "1", "-l", "1", "-singlefile", "-scale-to-x", "1000", "-scale-to-y", "-1", "-png", file, page]);
  await sharp(`${page}.png`).resize({ width: 640 }).webp({ quality: 72 }).toFile(join(OUT, `${key}.webp`));
}

const queue = [...todo];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let src = queue.shift(); src; src = queue.shift()) {
      await make(src).catch((e) => {
        failed++;
        console.error(`gagal: ${src} — ${e.message}`);
      });
    }
  })
);
rmSync(tmp, { recursive: true, force: true });
console.log(`${todo.length - failed} pratinjau dibuat, ${failed} gagal.`);
if (failed) process.exitCode = 1;
