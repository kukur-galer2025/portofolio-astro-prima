import type { ImageMetadata } from "astro";
import type { L } from "../i18n";
import rampung from "../assets/projects/rampung.webp";
import asasi from "../assets/projects/asasi.webp";
import starnas from "../assets/projects/starnas-asasi.webp";
import atex from "../assets/projects/atex.webp";
import edutechid from "../assets/projects/edutechid.webp";

export type LocalProject = {
  _id: string;
  title: L;
  description: L;
  cover: ImageMetadata;
  techStack: string[];
  demoLink?: string;
  githubLink?: string;
};

/**
 * Proyek yang disimpan di kode, bukan di Sanity. Tampil paling atas sesuai urutan di sini;
 * 3 yang pertama muncul di beranda dan 4 yang pertama di halaman CV.
 */
export const localProjects: LocalProject[] = [
  {
    _id: "local-rampung",
    title: { id: "Rampung — Manajemen Proyek", en: "Rampung — Project Management" },
    description: {
      id: "Aplikasi manajemen proyek berbahasa Indonesia untuk tim: papan tugas, linimasa, pencatatan jam kerja, CRM dan portal klien, hingga anggaran dan invoice per proyek dalam satu tempat.",
      en: "An Indonesian-language project management app for teams: task boards, timelines, time tracking, a CRM and client portal, plus per-project budgets and invoices in one place.",
    },
    cover: rampung,
    techStack: ["React", "Tailwind CSS"],
    demoLink: "https://rampung.biz/",
  },
  {
    _id: "local-asasi",
    title: { id: "Portal Resmi ASASI", en: "ASASI Official Portal" },
    description: {
      id: "Portal Perkumpulan Akademisi dan Saintis Indonesia: pendaftaran anggota, direktori nasional, verifikasi keaslian kartu anggota (KTA) lewat QR code, serta berita dan agenda organisasi.",
      en: "Portal of the Indonesian association of academics and scientists: membership applications, a national directory, QR-based membership card verification, plus news and the event calendar.",
    },
    cover: asasi,
    techStack: ["Laravel", "Livewire", "Alpine.js", "Tailwind CSS"],
    demoLink: "https://asasi.or.id/",
  },
  {
    _id: "local-starnas",
    title: "STARNAS ASASI & ICoABCD 2026",
    description: {
      id: "Situs Seminar Teknologi dan Sains Nasional ASASI: informasi acara, rundown, dan biaya, pendaftaran peserta, serta panduan, template, dan pengiriman makalah untuk penulis.",
      en: "Website for ASASI's national technology and science seminar: event details, schedule, and fees, participant registration, plus guidelines, templates, and paper submission for authors.",
    },
    cover: starnas,
    techStack: ["Laravel", "Tailwind CSS"],
    demoLink: "https://starnas.asasi.or.id/",
  },
  {
    _id: "local-atex",
    title: { id: "A-TEX — Simulasi Tes Bahasa Inggris", en: "A-TEX — English Test Simulation" },
    description: {
      id: "Simulasi tes bahasa Inggris berbasis komputer untuk persiapan STEP: Listening, Structure, dan Reading dengan timer per bagian, skor terkonversi, estimasi TOEFL, dan pembahasan jawaban.",
      en: "A computer-based English test simulator for STEP preparation: Listening, Structure, and Reading with per-section timers, converted scores, a TOEFL estimate, and answer explanations.",
    },
    cover: atex,
    techStack: ["Laravel", "Livewire", "Alpine.js", "Tailwind CSS"],
    demoLink: "https://atex.amania.id/",
  },
  {
    _id: "local-edutechid",
    title: { id: "EduTech.id — Portal Berita Pendidikan", en: "EduTech.id — Education News Portal" },
    description: {
      id: "Portal berita pendidikan, teknologi, dan riset Indonesia dengan kategori artikel, video, agenda event dan webinar, serta akun untuk pembaca dan kontributor.",
      en: "An Indonesian news portal for education, technology, and research, with article categories, video, event and webinar listings, and accounts for readers and contributors.",
    },
    cover: edutechid,
    techStack: ["Astro"],
    demoLink: "https://edutechid.com/",
  },
];
