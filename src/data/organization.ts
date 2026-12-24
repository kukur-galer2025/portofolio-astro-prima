import type { Experience } from "./profile";
import type { L } from "../i18n";
import logoLabIf from "../assets/logos/lab-if.jpg";
import logoAsasi from "../assets/logos/logo-asasi.webp";
import logoUkm from "../assets/logos/ukm-olahraga-ft.webp";
import logoUnsoedFc from "../assets/logos/unsoed-fc.webp";
import logoHmc from "../assets/logos/hmc.webp";
import logoHmif from "../assets/logos/hmif.webp";
import logoSmkn2 from "../assets/logos/smkn2-cilacap.webp";

/*
 * Isi halaman "Organisasi & Publikasi". Format sama dengan pengalaman kerja di profile.ts;
 * tanggal boleh "YYYY-MM", atau "YYYY" kalau bulannya tidak dicantumkan. `proof` = file sertifikat (opsional).
 */

export const leadership: Experience[] = [
  {
    company: "Laboratorium Informatika UNSOED",
    logo: logoLabIf,
    positions: [
      {
        title: { id: "Asisten Praktikum, 3 mata kuliah", en: "Teaching Assistant, 3 courses" },
        start: "2025-08",
        end: "2026-12",
        description: {
          id: "Memimpin dan membimbing sekitar 40 mahasiswa per kelas pada praktikum PBO Java, Jaringan Komputer, dan Pemrograman Website selama 3 semester, serta mengoordinasikan setiap sesi praktikum. Membantu menyelesaikan kendala teknis mahasiswa dan mendukung dosen dalam persiapan dan evaluasi praktikum.",
          en: "Led and mentored around 40 students per class in Java OOP, Computer Networks, and Web Programming over 3 semesters, coordinating every lab session. Resolved students' technical problems and supported lecturers in preparing and evaluating practicums.",
        },
      },
    ],
  },
  {
    company: "UKM Olahraga Fakultas Teknik UNSOED",
    logo: logoUkm,
    positions: [
      {
        title: { id: "Kepala Divisi Futsal", en: "Head of Futsal Division" },
        start: "2023-11",
        end: "2025-11",
        description: {
          id: "Memimpin divisi selama dua tahun: mengoordinasikan anggota, latihan, dan program divisi. Mengelola keikutsertaan tim di berbagai ajang olahraga serta komunikasi antara pemain dan pengurus UKM.",
          en: "Led the division for two years, coordinating members, training activities, and division programmes. Managed the team's participation in sporting events and communication between players and the unit's board.",
        },
      },
    ],
  },
  {
    company: "Unsoed FC",
    logo: logoUnsoedFc,
    location: { id: "Klub sepak bola Universitas Jenderal Soedirman", en: "Universitas Jenderal Soedirman football club" },
    positions: [
      {
        title: { id: "Staf Publik & Relasi", en: "Public Relations Staff" },
        start: "2025-03",
        end: "2026-03",
        description: {
          id: "Menjaga hubungan antara tim, anggota internal, dan pihak eksternal. Menangani publikasi kegiatan penting klub, termasuk pelantikan pengurus 2025/2026 dan kunjungan resmi Dewan Legislatif Mahasiswa.",
          en: "Maintained relationships between the team, internal members, and external parties. Handled publication of key club events, including the 2025/2026 executive board inauguration and the Student Legislative Council's official visit.",
        },
        proof: "/panitia/sertifikat_organisasi.pdf",
      },
    ],
  },
  {
    company: "Himpunan Mahasiswa Cilacap (HMC)",
    logo: logoHmc,
    positions: [
      {
        title: { id: "Staf Pengembangan Sumber Daya Manusia", en: "Human Resource Development Staff" },
        start: "2024-01",
        end: "2025-01",
        description: {
          id: "Mendukung program pengembangan anggota, mulai dari keterlibatan anggota, koordinasi internal, hingga kegiatan peningkatan kapasitas.",
          en: "Supported member development programmes, including member engagement, internal coordination, and capacity-building activities.",
        },
      },
    ],
  },
  {
    company: "Ikatan Alumni Otomotif SMK Negeri 2 Cilacap",
    logo: logoSmkn2,
    positions: [
      {
        title: { id: "Ketua", en: "Chair" },
        start: "2023-03",
        description: {
          id: "Mengoordinasikan kegiatan yang menjaga hubungan alumni dengan sekolah dan antar sesama alumni.",
          en: "Coordinate activities that keep alumni connected with the school and with each other.",
        },
      },
    ],
  },
  {
    company: "SMK Negeri 2 Cilacap",
    logo: logoSmkn2,
    positions: [
      {
        title: { id: "Koordinator & Pemain Ekstrakurikuler Futsal", en: "Futsal Extracurricular Coordinator and Player" },
        start: "2021",
        end: "2023",
        description: {
          id: "Mengelola sekaligus bermain untuk tim futsal sekolah dan meraih 4 gelar juara tingkat kabupaten.",
          en: "Managed and played for the school futsal team, winning 4 regency-level championships.",
        },
      },
      {
        title: { id: "Ketua Kelas", en: "Class President" },
        start: "2020",
        end: "2023",
        description: {
          id: "Terpilih sebagai ketua kelas tiga tahun berturut-turut.",
          en: "Elected class president for three consecutive years.",
        },
      },
    ],
  },
];

export const committees: Experience[] = [
  {
    company: "8 Webinar Nasional ASASI & IndoCEISS",
    logo: logoAsasi,
    positions: [
      {
        title: { id: "Panitia, Desainer Sertifikat & Operasional Acara", en: "Organising Committee, Certificate Designer & Event Operations" },
        start: "2026-05",
        end: "2026-08",
        description: {
          id: "Mendesain sertifikat resmi untuk 8 webinar seputar kolaborasi riset, hibah penelitian, dan karier dosen. Menjalankan operasional acara dari persiapan hingga pelaksanaan untuk peserta akademisi dan peneliti tingkat nasional.",
          en: "Designed the official certificates for all 8 webinars on research collaboration, research grants, and lecturer career development. Ran event operations from preparation to execution for national audiences of academics and researchers.",
        },
      },
    ],
  },
  {
    company: "Soedirman National Football Competition (SNFC) 2025",
    logo: logoUnsoedFc,
    positions: [
      {
        title: { id: "Staf Divisi Hubungan Masyarakat", en: "Public Relations Division Staff" },
        start: "2025-11",
        end: "2025-11",
        proof: "/panitia/snfc-2025.pdf",
        description: {
          id: "Menangani hubungan masyarakat untuk kompetisi sepak bola antarperguruan tinggi tingkat nasional, 9–14 November 2025.",
          en: "Handled public relations for a national inter-university football competition held on 9–14 November 2025.",
        },
      },
    ],
  },
  {
    company: "Maskrab Makrab 2025 · HMIF",
    logo: logoHmif,
    positions: [
      {
        title: { id: "Staf Divisi Keamanan", en: "Security Division Staff" },
        start: "2025",
        end: "2025",
        proof: "/panitia/makrab-hmif-2025.pdf",
        description: {
          id: "Bertugas di divisi keamanan pada acara Himpunan Mahasiswa Informatika bertema “United We Stand, United We Shine”.",
          en: "Served in the security division at the Informatics Student Association event themed “United We Stand, United We Shine”.",
        },
      },
    ],
  },
  {
    company: "Informatics Championship 2024 · HMIF",
    logo: logoHmif,
    positions: [
      {
        title: { id: "Staf Divisi Acara, Transportasi & Perlengkapan", en: "Event, Transportation & Equipment Division Staff" },
        start: "2024-09",
        end: "2024-10",
        proof: "/panitia/informatics-championship-2024.pdf",
        description: {
          id: "Mendukung kebutuhan acara, transportasi, dan perlengkapan untuk rangkaian kompetisi tingkat nasional selama sebulan.",
          en: "Supported event, transportation, and equipment needs for a month-long, national-level competition series.",
        },
      },
    ],
  },
];

export type Publication = {
  title: string;
  /** Urutan penulis sesuai makalah / sertifikat. */
  authors?: string[];
  scope: "international" | "national";
  /** Forum tempat makalah dipresentasikan. */
  event: string;
  /** Jurnal / prosiding tujuan. */
  outlet: L;
  date: string;
  /** Pengganti teks tanggal, untuk acara lebih dari satu hari. */
  dateLabel?: L;
  topics: string[];
  /** Link DOI / halaman makalah, diisi kalau sudah terbit. */
  url?: string;
  /** Sertifikat pemakalah, di public/publikasi/. */
  proof?: string;
};

export const publications: Publication[] = [
  {
    title: "A Dual-Agent LLM Architecture with Multimodal RAG for Adaptive E-Learning and Socratic Mentorship: A Case Study on Amania.id",
    scope: "international",
    event: "ICIC 2026, APTIKOM · Universitas Atma Jaya Yogyakarta",
    outlet: { id: "Prosiding IEEE Xplore, target terindeks Scopus", en: "IEEE Xplore proceedings, Scopus-targeted" },
    date: "2026-10-08",
    dateLabel: { id: "8–9 Okt 2026", en: "8–9 Oct 2026" },
    proof: "/publikasi/icic-2026-dual-agent-llm.png",
    topics: ["LLM", "Multimodal RAG", "E-Learning"],
  },
  {
    title: "Hybrid Retrieval-Augmented Generation Architecture with Dynamic Transactional Data Integration for an Information Service Chatbot on an Integrated Digital Services Platform",
    authors: ["Prima Dzaky Hibatulloh", "Nurul Hidayat", "Raditya Yusuf Ramadhan", "Hammas Harya Sena"],
    scope: "national",
    event: "SENIKO 2026",
    outlet: { id: "Jurnal mitra JUTIF (SINTA 2)", en: "Partner journal JUTIF (SINTA 2)" },
    date: "2026-10-24",
    proof: "/publikasi/seniko-2026-hybrid-rag.pdf",
    topics: ["RAG", "Chatbot"],
  },
  {
    title: "Multilingual Sentence-BERT Content-Based News Recommender System for Supporting English Language Teaching Resource Discovery",
    authors: ["Prima Dzaky Hibatulloh", "Nisa Roiyasa", "Nurul Hidayat", "Lasmedi Afuan", "Raditya Yusuf Ramadhan", "Hammas Harya Sena"],
    scope: "national",
    event: "SENIKO 2026",
    outlet: { id: "Jurnal mitra JUTIF (SINTA 2)", en: "Partner journal JUTIF (SINTA 2)" },
    date: "2026-10-24",
    proof: "/publikasi/seniko-2026-sentence-bert.pdf",
    topics: ["Sentence-BERT", "Recommender System", "NLP"],
  },
];

export type Copyright = {
  title: string;
  kind: L;
  /** Tanggal permohonan pencatatan. */
  date: string;
  number: string;
  /** Judul proyek di halaman Proyek yang memakai karya ini. */
  project?: string;
  creators: string[];
  /** Surat pencatatan, di public/hki/. Tutup dulu alamat rumah para pencipta sebelum dipasang. */
  proof: string;
};

export const copyrights: Copyright[] = [
  {
    title: "PinjemLur: Platform Berbasis Web Layanan Peminjaman Barang di Purbalingga",
    kind: { id: "Program Komputer", en: "Computer Program" },
    date: "2026-06-22",
    number: "001294874",
    project: "Sistem Sewa Pinjam Barang PinjemLur",
    creators: ["Prima Dzaky Hibatulloh", "Dzaky Alfikri", "Fatimah Nurmawati", "Novia Rizky Aryani", "Fikry Mumtaz Pratama", "Rajendra Rangga Priyatama"],
    proof: "/hki/pinjemlur.jpg",
  },
];
