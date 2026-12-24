/**
 * Fallback content for projects whose fields are still empty in Sanity.
 * Sanity always wins: once a description / tech stack is filled in the Studio, it is used instead.
 *
 * Written from what each live demo site (or its cover screenshot) actually shows; tech stacks are
 * only listed where they could be detected from the site itself, or from the experience entries.
 * Keyed by the project title in Sanity.
 */
export const projectFallbacks: Record<
  string,
  { description?: string; techStack?: string[]; fixDemoLink?: { from: string; to: string } }
> = {
  "GI Tourism": {
    description:
      "Platform pariwisata Indikasi Geografis (GI) Indonesia untuk menjelajahi destinasi, produk khas, gastronomi, dan pengalaman autentik daerah — dilengkapi peta interaktif, layanan B2B, dan pemesanan perjalanan dwibahasa.",
  },
  "Sistem Sewa Pinjam Barang PinjemLur": {
    description:
      "Platform sewa barang — dari kamera profesional hingga perlengkapan camping — dengan katalog, paket hemat, keranjang, serta verifikasi identitas dan deposit agar transaksi aman.",
  },
  "Smart Inventory System": {
    description:
      "Aplikasi inventaris berbasis web untuk Kedana Kedini guna mencatat dan memantau stok barang secara terpusat, dengan akses login per pengguna.",
    techStack: ["Laravel", "Alpine.js"],
  },
  "Profile Page Kampung Cibun Banyumas": {
    description:
      "Website profil desa wisata Kampung Cibun, Banyumas: program pemberdayaan warga, ekowisata, produk lokal (durian, madu, teh kapulaga), dan ajakan kemitraan untuk desa wisata berkelanjutan.",
    techStack: ["Next.js", "React"],
  },
  "Sistem Tryout CASN dan Kedinasan": {
    description:
      "Platform bimbel dan try out online Ruang Juang untuk persiapan tes CPNS dan sekolah kedinasan, dengan pendaftaran try out, paket promo, dan dashboard peserta.",
    techStack: ["Laravel", "Livewire", "Tailwind CSS", "Alpine.js"],
    // In Sanity this points at piusmart.my.id (the debt-tracking app); the cover shows Ruang Juang.
    fixDemoLink: { from: "https://piusmart.my.id/login", to: "https://ruangjuang.id/" },
  },
  "E-Commerce Unsoed Press": {
    description:
      "Toko buku resmi dan layanan penerbitan Universitas Jenderal Soedirman: katalog buku fisik, koleksi e-book, berita kampus, voucher, hingga pembelian dengan pengiriman ke seluruh Indonesia.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Laravel"],
  },
  "Sistem Manajemen Depot Galon": {
    description:
      "GO GALON — sistem manajemen usaha isi ulang air galon yang membantu pemilik depot mengelola operasional bisnisnya dalam satu dashboard.",
    techStack: ["Laravel", "Tailwind CSS"],
  },
  "Platform Bimbingan Online": {
    description:
      "Bimbingan.app: ruang kerja bimbingan skripsi & tugas akhir yang menyatukan dosen dan mahasiswa — task, revisi, jadwal pertemuan, kolaborasi multi-dosen, hingga berita acara bimbingan dalam PDF.",
    techStack: ["Laravel", "Alpine.js"],
  },
  "Keluarga Alumni FAPET Unsoed": {
    description:
      "Portal Keluarga Alumni Fakultas Peternakan Unsoed (KAFAPET) dengan jejaring dan direktori alumni, portal karir, artikel, agenda acara, serta donasi.",
    techStack: ["Astro", "Tailwind CSS"],
  },
  "Debt Tracking System": {
    description:
      "Piusmart Executive: sistem pencatatan piutang usaha — data pelanggan, status jatuh tempo, filter per periode, statistik piutang, serta cetak PDF dan ekspor Excel.",
    techStack: ["Laravel", "Alpine.js", "Tailwind CSS"],
  },
};

/**
 * English project descriptions for the /en site, keyed by the project title in Sanity.
 * Used on English pages instead of the (Indonesian) Sanity / fallback description.
 */
export const projectDescriptionsEn: Record<string, string> = {
  "GI Tourism":
    "A tourism platform for Indonesia's Geographical Indication (GI) regions to explore destinations, signature products, gastronomy, and authentic local experiences — with an interactive map, B2B services, and bilingual trip booking.",
  "Sistem Sewa Pinjam Barang PinjemLur":
    "An item rental platform — from professional cameras to camping gear — with a catalogue, bundle deals, a cart, plus identity verification and deposits to keep transactions safe.",
  "Smart Inventory System":
    "A web-based inventory app for Kedana Kedini to record and monitor stock centrally, with per-user login access.",
  "Profile Page Kampung Cibun Banyumas":
    "Website for the Kampung Cibun tourism village in Banyumas: community empowerment programmes, ecotourism, local products (durian, honey, cardamom tea), and a call for partnerships toward a sustainable tourism village.",
  "Sistem Tryout CASN dan Kedinasan":
    "Ruang Juang's online tutoring and practice-test platform for Indonesian civil service (CPNS) and official-academy entrance exams, with test registration, promo packages, and a participant dashboard.",
  "E-Commerce Unsoed Press":
    "The official bookstore and publishing service of Universitas Jenderal Soedirman: print book catalogue, e-book collection, campus news, vouchers, and checkout with shipping across Indonesia.",
  "Sistem Manajemen Depot Galon":
    "GO GALON — a management system for water refill depots that helps owners run their daily operations from a single dashboard.",
  "Platform Bimbingan Online":
    "Bimbingan.app: a thesis supervision workspace that brings lecturers and students together — tasks, revisions, meeting schedules, multi-supervisor collaboration, and supervision minutes exported to PDF.",
  "Keluarga Alumni FAPET Unsoed":
    "Alumni portal of the Faculty of Animal Science, Unsoed (KAFAPET), with an alumni network and directory, career portal, articles, event calendar, and donations.",
  "Debt Tracking System":
    "Piusmart Executive: an accounts-receivable tracker — customer data, due-date status, period filters, receivables statistics, plus PDF printing and Excel export.",
};

/** Judul lama di Sanity → judul yang dipakai di situs. Kunci di atas memakai judul baru. */
export const projectRenames: Record<string, string> = {
  "Sistem Sewa Pinjam Barang PinjemDong": "Sistem Sewa Pinjam Barang PinjemLur",
};
