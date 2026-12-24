# Portofolio — Prima Dzaky Hibatulloh

Dibangun dengan **Astro 7**, **Svelte 5** (untuk bagian interaktif), dan **Tailwind CSS 4**.
Data proyek & sertifikat diambil dari **Sanity CMS** (project `ijthr5am`) saat build.
Situs tersedia dalam dua bahasa: Indonesia di `/` dan Inggris di `/en`.
Online di **https://primadzaky.amania.id**.

## Menjalankan

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # hasil statis di ./dist
npm run preview   # melihat hasil build
```

## Struktur

| Lokasi | Isi |
| --- | --- |
| `src/data/profile.ts` | Semua konten statis: profil, skripsi, pengalaman, testimoni, skill, layanan, volunteer. Teks yang beda per bahasa ditulis `{ id: "…", en: "…" }` |
| `src/pages/[...lang]/` | Halaman; tiap file dibuat dua kali (`/about` dan `/en/about`) |
| `src/pages/[...lang]/cv.astro` | CV siap cetak (A4) yang disusun otomatis dari `profile.ts` |
| `src/pages/sitemap.xml.ts`, `robots.txt.ts` | Sitemap dua bahasa & robots.txt |
| `src/i18n/` | Helper bahasa (`tr`, `localize`, `getLang`) dan teks UI bersama (`ui.ts`) |
| `src/components/` | Komponen `.astro` (tanpa JS) dan `.svelte` (interaktif) |
| `src/components/BaseHead.astro` | Tag SEO: canonical, hreflang, Open Graph, JSON-LD |
| `src/layouts/Layout.astro` | Kerangka halaman, tema, view transitions |
| `src/styles/global.css`, `motion.css` | Warna (light/dark), gaya global, dan animasi |
| `src/scripts/motion.ts` | Animasi saat scroll, hitung angka, efek kursor |
| `src/lib/sanity.ts` | Query ke Sanity |
| `src/lib/period.ts` | Format tanggal & durasi kerja ("Jul 2026 – Saat ini · 5 bln") |
| `src/data/organization.ts` | Isi halaman Organisasi & Publikasi |
| `src/data/localProjects.ts` | Proyek yang disimpan di kode (tampil paling atas; gambar di `src/assets/projects/`) |
| `src/data/projectFallbacks.ts` | Deskripsi cadangan proyek (isi Sanity diutamakan) + deskripsi bahasa Inggris |
| `src/assets/` | Foto & logo (otomatis dioptimasi saat build) |
| `public/` | Favicon, ikon aplikasi, `og.png` (gambar pratinjau link), PDF sertifikat kepanitiaan |

## Mengubah konten

- **Pengalaman kerja**: isi `start`/`end` dengan format `"2026-11"`; kosongkan `end` untuk peran yang masih
  berjalan. Durasi, urutan, dan badge "Saat ini" dihitung otomatis.
- **Testimoni**: tambahkan ke `testimonials` di `profile.ts` (contoh ada di komentar). Seksi testimoni
  di beranda baru muncul setelah ada isinya.
- **Proyek baru di Sanity**: tambahkan juga deskripsi bahasa Inggrisnya di `projectDescriptionsEn`
  (`src/data/projectFallbacks.ts`); kalau tidak, halaman `/en` memakai deskripsi bahasa Indonesia.
- **CV** ada di `/cv` dan `/en/cv`; tombol "Simpan sebagai PDF" membuka dialog cetak browser.

## Catatan

- Judul, kategori, dan penerbit sertifikat dikoreksi di `src/data/certificates.ts` (termasuk salinan ganda yang disembunyikan
  dan sertifikat lokal di `public/sertifikat/`). Kalau judulnya sudah diperbaiki di Sanity, judul dari Sanity yang dipakai
- Setelah menambah sertifikat berbentuk PDF, jalankan `npm run thumbs` untuk membuat gambar pratinjaunya, lalu commit
  isi `src/assets/thumbs/`
- Situs ini **statis**: setelah menambah proyek/sertifikat di Sanity, jalankan `npm run build` lagi
  (atau pasang *deploy hook* di Vercel/Netlify yang dipicu webhook Sanity). Durasi kerja yang masih
  berjalan juga baru bertambah setelah build ulang.
- Sanity Studio untuk mengedit konten tetap ada di proyek `portfolio-web` (`/studio`),
  atau bisa di-hosting terpisah dengan `npx sanity deploy`.
- Saat build, link demo proyek dicek; demo yang sedang error (mis. 502) tidak ditampilkan dan muncul lagi
  otomatis pada build berikutnya setelah situsnya hidup.
- `public/og.png` dibuat dari foto & data saat ini; perlu dibuat ulang kalau nama/peran/IPK berubah.
