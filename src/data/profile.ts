import type { ImageMetadata } from "astro";
import {
  siNextdotjs, siReact, siVuedotjs, siTailwindcss, siAlpinedotjs, siBootstrap, siJavascript,
  siHtml5, siCss, siLaravel, siLivewire, siPhp, siCodeigniter, siNodedotjs, siGo, siCplusplus,
  siFlutter, siDart, siMysql, siPostgresql, siDocker, siGit, siGithub, siFigma, siPostman,
  siLaragon, siXampp, siWhatsapp, siInstagram,
} from "simple-icons";
import { brand, icon, linkedin, type LucideName } from "../lib/icons";
import type { L } from "../i18n";

import photo from "../assets/fotoku.jpg";
import posterBestGraduate from "../assets/awards/lulusan-terbaik-ft.jpg";
import logoAmania from "../assets/logos/logo-amania.webp";
import logoLabIf from "../assets/logos/lab-if.jpg";
import logoEdutech from "../assets/logos/edutech.png";
import logoRj from "../assets/logos/logorj.webp";
import logoAsasi from "../assets/logos/logo-asasi.webp";
import logoPertamina from "../assets/logos/pertamina.webp";

/*
 * All site content lives here. Text that differs per language is written as
 * { id: "…", en: "…" }; text that is the same in both languages is a plain string.
 */

/* ------------------------------------------------------------------ */
/* Profil                                                              */
/* ------------------------------------------------------------------ */

export const profile = {
  name: "Prima Dzaky Hibatulloh",
  shortName: "Prima Dzaky",
  handle: "@zakypatra",
  /** Shown under the name and as the About headline. */
  role: "Fresh Graduate & Full-Stack Web Developer",
  /** Job title without the status, for search engines. */
  jobTitle: "Full-Stack Web Developer",
  location: { id: "Purwokerto, Jawa Tengah", en: "Purwokerto, Central Java, Indonesia" } as L,
  city: "Purwokerto",
  email: "primadzakyhibatulloh@gmail.com",
  phone: "+62 878-6427-0595",
  photo,
  available: true,
  /** Opening line of the hero paragraph. */
  status: {
    id: "Fresh graduate S1 Informatika UNSOED & Full-Stack Web Developer.",
    en: "Fresh Informatics graduate of UNSOED & Full-Stack Web Developer.",
  } as L,
  intro: {
    id: "Saya membantu bisnis dan institusi merancang strategi digital sekaligus membangun aplikasinya dari nol — mulai dari antarmuka yang rapi hingga arsitektur back-end yang andal dan teroptimasi.",
    en: "I help businesses and institutions shape their digital strategy and build the applications behind it from scratch — from clean interfaces to reliable, well-optimised back-end architecture.",
  } as L,
  about: [
    {
      id: "Saya fresh graduate S1 Informatika Universitas Jenderal Soedirman (UNSOED) yang lulus dalam 3 tahun 3 bulan dengan IPK 3.94 dan predikat Lulusan Terbaik Fakultas Teknik serta Jurusan Informatika. Sebagai web developer, saya menikmati keseluruhan proses perancangan sistem: dari riset kebutuhan dan desain UI/UX, hingga arsitektur back-end dan database. Fokus saya adalah solusi digital yang responsif, cepat, dan tepat sasaran.",
      en: "I'm a fresh Informatics graduate of Universitas Jenderal Soedirman (UNSOED). I finished my degree in 3 years and 3 months with a GPA of 3.94 and was named Best Graduate of both the Faculty of Engineering and the Department of Informatics. As a web developer, I enjoy the whole process of designing a system: from requirements research and UI/UX design to back-end and database architecture. My focus is digital solutions that are responsive, fast, and on target.",
    },
    {
      id: "Pengalaman mengoordinasikan laboratorium, memimpin organisasi mahasiswa, dan mengelola proyek telah mengasah kemampuan saya dalam manajemen proyek, mentoring teknis, dan pemecahan masalah secara kolaboratif. Saya selalu menempatkan pemahaman kebutuhan pengguna di depan sebelum menulis kode.",
      en: "Coordinating a university lab, leading student organisations, and managing projects have sharpened my skills in project management, technical mentoring, and collaborative problem solving. I always make sure I understand what users need before I write any code.",
    },
  ] as L[],
  education: {
    degree: { id: "S1 Informatika", en: "Bachelor of Informatics" } as L,
    institution: "Universitas Jenderal Soedirman",
    shortInstitution: "UNSOED",
    city: "Purwokerto",
    gpa: "3.94",
    /** Masa studi dalam bulan (3 tahun 3 bulan); masa studi normal S1 = 48 bulan. */
    studyMonths: 39,
    graduated: true,
  },
};

/** Best-graduate awards (faculty and department), with the Instagram post that announced the faculty one. */
export const bestGraduate = {
  title: { id: "Lulusan Terbaik Fakultas Teknik dan Informatika", en: "Best Graduate in Engineering and Informatics" } as L,
  short: { id: "Lulusan Terbaik FT UNSOED", en: "Best Graduate, UNSOED Engineering" } as L,
  text: {
    id: "Meraih dua predikat di Universitas Jenderal Soedirman: lulusan terbaik tingkat fakultas dan lulusan terbaik tingkat jurusan.",
    en: "Earned two awards at Universitas Jenderal Soedirman: best graduate of the faculty and best graduate of the department.",
  } as L,
  period: { id: "Desember 2026", en: "December 2026" } as L,
  awards: [
    {
      title: { id: "Lulusan Terbaik Fakultas Teknik", en: "Best Graduate, Faculty of Engineering" } as L,
      proof: { id: "Lihat postingan BEM FT Unsoed", en: "View the BEM FT Unsoed post" } as L,
      url: "https://www.instagram.com/p/Dg-fGbjk1WT/",
    },
    {
      title: { id: "Lulusan Terbaik Jurusan Informatika", en: "Best Graduate, Department of Informatics" } as L,
      proof: { id: "Lihat sertifikat dari Dekan", en: "View the Dean's certificate" } as L,
      url: "/sertifikat/lulusan-terbaik-informatika-unsoed-2026.pdf",
    },
  ],
  post: {
    url: "https://www.instagram.com/p/Dg-fGbjk1WT/",
    account: "bemftunsoed",
    accountName: "BEM Fakultas Teknik Unsoed",
    date: "2026-12-15",
    image: posterBestGraduate,
    imageAlt: {
      id: "Poster ucapan BEM FT Unsoed: Prima Dzaky H., IF'23, IPK 3,94, Lulusan Terbaik Fakultas Teknik",
      en: "BEM FT Unsoed congratulations poster: Prima Dzaky H., Informatics 2023, GPA 3.94, Best Graduate of the Faculty of Engineering",
    } as L,
  },
};

/** Undergraduate thesis (skripsi), from its abstract. */
export const thesis = {
  year: "2026",
  title: {
    id: "Penerapan Metode Profile Matching pada Sistem Informasi Rekrutmen Pengurus Organisasi Mahasiswa Berbasis Web di Universitas Jenderal Soedirman",
    en: "Application of the Profile Matching Method in a Web-Based Information System for Recruiting Student Organization Administrators at Universitas Jenderal Soedirman",
  } as L,
  summary: {
    id: "Rekrutmen pengurus ormawa di UNSOED masih tersebar di media sosial, penilaiannya subjektif, dan penempatan divisinya belum didukung alat ukur kompetensi. Saya membangun sistem informasi rekrutmen terpusat dengan Laravel dan MySQL yang menerapkan metode Profile Matching — perhitungan GAP, bobot GAP, Core & Secondary Factor, hingga perankingan — untuk menghasilkan rekomendasi peringkat pelamar, dengan keputusan akhir tetap di tangan panitia.",
    en: "Recruitment of student organisation administrators at UNSOED relied on information scattered across social media, subjective assessment, and division placement without a competency measure. I built a centralised recruitment information system with Laravel and MySQL that applies the Profile Matching method — GAP calculation, GAP weighting, Core & Secondary Factors, and ranking — to recommend an applicant ranking, while the final decision stays with the committee.",
  } as L,
  results: [
    { value: "100%", label: { id: "dari 86 test case Black Box valid", en: "of 86 Black Box test cases passed" } },
    { value: { id: "98,81%", en: "98.81%" }, label: { id: "skor UAT (7 responden), kategori sangat baik", en: "UAT score (7 respondents), rated very good" } },
    { value: "5", label: { id: "angka desimal identik dengan perhitungan Excel", en: "decimal places identical to the Excel calculation" } },
    { value: "5", label: { id: "aktor, dari super admin hingga wakil rektor", en: "user roles, from super admin to vice rector" } },
  ] as { value: L; label: L }[],
  stack: ["Laravel", "MySQL", "Profile Matching", "Waterfall", "Black Box Testing", "UAT"],
};

export const socials = [
  {
    name: "LinkedIn",
    label: "Prima Dzaky Hibatulloh",
    href: "https://www.linkedin.com/in/prima-dzaky-hibatulloh-93078b34b/",
    svg: (cls?: string) => brand(linkedin, cls),
  },
  {
    name: "WhatsApp",
    label: profile.phone,
    href: "https://wa.me/6287864270595",
    svg: (cls?: string) => brand(siWhatsapp, cls),
  },
  {
    name: "Instagram",
    label: "@zakypatra",
    href: "https://www.instagram.com/zakypatra/",
    svg: (cls?: string) => brand(siInstagram, cls),
  },
];

export const navItems: { label: L; href: string }[] = [
  { label: { id: "Tentang", en: "About" }, href: "/about" },
  { label: { id: "Proyek", en: "Projects" }, href: "/projects" },
  { label: { id: "Sertifikat", en: "Certificates" }, href: "/achievements" },
  { label: "Volunteer", href: "/volunteer" },
  { label: { id: "Organisasi & Publikasi", en: "Leadership & Research" }, href: "/leadership" },
  { label: { id: "Layanan", en: "Services" }, href: "/services" },
];

/* ------------------------------------------------------------------ */
/* Testimoni                                                           */
/* ------------------------------------------------------------------ */

/**
 * Real quotes only — the section stays hidden while this list is empty. Example:
 * {
 *   quote: { id: "Prima sangat cepat memahami kebutuhan kami…", en: "Prima quickly understood…" },
 *   name: "Nama Pemberi Testimoni",
 *   role: { id: "Ketua", en: "Chair" },
 *   company: "ASASI NTB",
 *   photo: fotoOrangnya, // optional: import from src/assets
 * },
 */
export type Testimonial = { quote: L; name: string; role: L; company?: string; photo?: ImageMetadata };
export const testimonials: Testimonial[] = [];

/* ------------------------------------------------------------------ */
/* Pengalaman                                                          */
/* ------------------------------------------------------------------ */

/**
 * One entry per employer. A single role is a one-item `positions` list; several roles at the
 * same place are shown LinkedIn-style as a nested timeline. Dates are "YYYY-MM" (or "YYYY" if the month is unknown); leave `end`
 * empty for a role you still hold. Entries are sorted automatically (ongoing first, newest first).
 */
export type Position = {
  title: L;
  start: string;
  end?: string;
  /** Overrides the employer's employment type for this role. */
  type?: L;
  description?: L;
  skills?: string[];
  /** Certificate file under /public, linked from the role. */
  proof?: string;
};

export type Experience = {
  company: string;
  logo?: ImageMetadata;
  /** Employment type, e.g. "Full-time", "Kontrak", "Magang". */
  type?: L;
  location?: L;
  /** One-line summary, used where space is tight (CV). */
  summary?: L;
  positions: Position[];
};

const CONTRACT: L = { id: "Kontrak", en: "Contract" };

const latestEnd = (e: Experience) =>
  e.positions.some((p) => !p.end) ? "9999-12" : e.positions.map((p) => p.end!).sort().at(-1)!;
const latestStart = (e: Experience) => e.positions.map((p) => p.start).sort().at(-1)!;

/** Earliest start / latest end across an employer's roles (end undefined = ongoing). */
export const experienceSpan = (e: Experience) => ({
  start: e.positions.map((p) => p.start).sort()[0],
  end: e.positions.some((p) => !p.end) ? undefined : e.positions.map((p) => p.end!).sort().at(-1),
});

const experienceData: Experience[] = [
  {
    company: "ASASI NTB",
    logo: logoAsasi,
    location: { id: "Nusa Tenggara Barat", en: "West Nusa Tenggara" },
    summary: {
      id: "Web Programmer di Asosiasi Akademisi dan Saintis Indonesia (ASASI) NTB.",
      en: "Web Programmer at the Indonesian Association of Academics and Scientists (ASASI) NTB.",
    },
    positions: [
      {
        title: "Web Programmer",
        start: "2026-11",
        end: "2026-12",
        description: {
          id: "Mengembangkan, memelihara, dan menyempurnakan platform web asosiasi (asasi.or.id).",
          en: "Developed, maintained, and enhanced the association's web platform (asasi.or.id).",
        },
        skills: ["Laravel", "Livewire"],
      },
    ],
  },
  {
    company: "Laboratorium Informatika UNSOED",
    logo: logoLabIf,
    type: CONTRACT,
    location: { id: "Purbalingga, Jawa Tengah · Di lokasi", en: "Purbalingga, Central Java · On-site" },
    summary: {
      id: "Asisten praktikum Pemrograman Website, Jaringan Komputer, dan PBO.",
      en: "Lab assistant for Web Programming, Computer Networks, and Object-Oriented Programming.",
    },
    positions: [
      {
        title: { id: "Asisten Praktikum Pemrograman Website", en: "Web Programming Lab Assistant" },
        start: "2026-07",
        end: "2026-12",
        description: {
          id: "Membimbing mahasiswa memahami arsitektur fundamental pengembangan web modern serta menyusun materi praktikum yang berorientasi pada standar industri.",
          en: "Guided students through the fundamental architecture of modern web development and prepared lab material aligned with industry standards.",
        },
        skills: ["HTML", "CSS", "PHP"],
      },
      {
        title: { id: "Asisten Praktikum Jaringan Komputer", en: "Computer Networks Lab Assistant" },
        start: "2026-01",
        end: "2026-06",
        description: {
          id: "Mendampingi mahasiswa dalam memahami konsep dasar jaringan serta penerapannya melalui kegiatan praktikum, termasuk konfigurasi IP Address, DHCP, routing, NAT, firewall, dan manajemen bandwidth menggunakan perangkat MikroTik.",
          en: "Helped students understand networking fundamentals and apply them in lab sessions, including IP addressing, DHCP, routing, NAT, firewall, and bandwidth management on MikroTik devices.",
        },
        skills: ["MikroTik", "Cisco Packet Tracer"],
      },
      {
        title: { id: "Asisten Praktikum Pemrograman Berorientasi Objek", en: "Object-Oriented Programming Lab Assistant" },
        start: "2025-08",
        end: "2025-12",
        description: {
          id: "Memimpin dan membimbing sekitar 40 praktikan dalam praktikum Object-Oriented Programming dasar berbasis Java, dengan penekanan pada kode yang bersih dan terstruktur.",
          en: "Led and mentored around 40 students in introductory Object-Oriented Programming labs in Java, with an emphasis on clean, well-structured code.",
        },
        skills: ["Java", "Object-Oriented Programming (OOP)"],
      },
    ],
  },
  {
    company: "Amania Indonesia",
    logo: logoAmania,
    type: { id: "Magang", en: "Internship" },
    summary: {
      id: "Memimpin perencanaan dan eksekusi proyek digital lintas divisi.",
      en: "Led the planning and delivery of cross-division digital projects.",
    },
    positions: [
      {
        title: "Project Manager Intern",
        start: "2026-03",
        end: "2026-11",
        description: {
          id: "Memimpin perencanaan dan eksekusi strategis untuk berbagai proyek digital, memastikan siklus pengembangan berjalan tepat waktu dengan standar kualitas tinggi. Bertanggung jawab dalam orkestrasi tim lintas divisi untuk menyelaraskan solusi teknis dengan target bisnis perusahaan.",
          en: "Led the strategic planning and execution of digital projects, keeping development cycles on schedule and to a high quality bar. Responsible for orchestrating cross-division teams to align technical solutions with the company's business goals.",
        },
        skills: ["Project Planning", "Project Management"],
      },
    ],
  },
  {
    company: "UNSOED Press",
    type: CONTRACT,
    summary: {
      id: "Katalog buku digital dan platform percetakan terpadu.",
      en: "Digital book catalogue and integrated printing platform.",
    },
    positions: [
      {
        title: "Fullstack Developer",
        start: "2026-07",
        end: "2026-09",
        description: {
          id: "Merancang dan mengembangkan katalog buku digital interaktif serta platform percetakan terpadu. Membangun arsitektur headless dengan Next.js di sisi klien dan Laravel di sisi server untuk manajemen data buku, inventaris, dan alur percetakan.",
          en: "Designed and built an interactive digital book catalogue and an integrated printing platform, with a headless architecture — Next.js on the client and Laravel on the server — for book data, inventory, and the printing workflow.",
        },
        skills: ["Next.js", "Laravel", "REST API"],
      },
    ],
  },
  {
    company: "EduTechid",
    logo: logoEdutech,
    type: "Part-time",
    summary: {
      id: "Aplikasi web edukasi dengan Laravel dan Alpine.js.",
      en: "Educational web applications with Laravel and Alpine.js.",
    },
    positions: [
      {
        title: "Web Programmer",
        start: "2025-12",
        end: "2026-02",
        description: {
          id: "Merancang dan membangun aplikasi web berperforma tinggi dengan Laravel dan Alpine.js, berfokus pada arsitektur yang scalable dan fitur yang meningkatkan pengalaman pengguna di ranah edukasi.",
          en: "Designed and built high-performance web applications with Laravel and Alpine.js, focusing on scalable architecture and features that improve the user experience in education.",
        },
        skills: ["Laravel", "Alpine.js"],
      },
    ],
  },
  {
    company: "Ruang Juang",
    logo: logoRj,
    type: CONTRACT,
    summary: {
      id: "Membangun platform ruangjuang.id dari nol dengan TALL stack.",
      en: "Built the ruangjuang.id platform from scratch on the TALL stack.",
    },
    positions: [
      {
        title: "Fullstack Engineer",
        start: "2025-09",
        end: "2025-12",
        description: {
          id: "Berperan sebagai pendorong teknis dalam membangun platform ruangjuang.id dari nol. Menghadirkan interaksi UI real-time tanpa mengorbankan performa menggunakan ekosistem TALL (Tailwind, Alpine, Laravel, Livewire).",
          en: "Technical driver in building the ruangjuang.id platform from scratch, delivering real-time UI interactions without sacrificing performance on the TALL stack (Tailwind, Alpine, Laravel, Livewire).",
        },
        skills: ["Laravel", "Livewire", "Tailwind CSS", "Alpine.js"],
      },
    ],
  },
  {
    company: "ASASI NTB",
    logo: logoAsasi,
    type: "Part-time",
    location: { id: "Nusa Tenggara Barat", en: "West Nusa Tenggara" },
    summary: {
      id: "Sistem pendaftaran Seminar Nasional (starnas.asasi.or.id).",
      en: "National Seminar registration system (starnas.asasi.or.id).",
    },
    positions: [
      {
        title: "Web Application Developer",
        start: "2025-09",
        end: "2025-12",
        description: {
          id: "Membangun sistem informasi dan portal pendaftaran resmi Seminar Nasional ASASI NTB (starnas.asasi.or.id), dengan antarmuka yang intuitif dan database yang stabil melayani ratusan pengguna secara bersamaan.",
          en: "Built the information system and official registration portal for the ASASI NTB National Seminar (starnas.asasi.or.id), with an intuitive interface and a stable database serving hundreds of concurrent users.",
        },
        skills: ["Laravel", "Tailwind CSS"],
      },
    ],
  },
  {
    company: "PT Kilang Pertamina Internasional",
    logo: logoPertamina,
    type: { id: "Magang", en: "Internship" },
    location: { id: "Cilacap, Jawa Tengah", en: "Cilacap, Central Java" },
    summary: {
      id: "Sistem Pendaftaran Kerja Praktik di Pertamina RU IV Cilacap.",
      en: "Student internship registration system at Pertamina RU IV Cilacap.",
    },
    positions: [
      {
        title: "Fullstack Engineer",
        start: "2025-07",
        end: "2025-08",
        description: {
          id: "Merancang Sistem Pendaftaran Kerja Praktik Mahasiswa di lingkungan Pertamina RU IV Cilacap, mengadopsi standar enterprise berarsitektur MVC dengan C# dan ASP.NET.",
          en: "Designed the student internship registration system for Pertamina RU IV Cilacap, following enterprise standards with an MVC architecture in C# and ASP.NET.",
        },
        skills: ["C#", "ASP.NET", "MVC"],
      },
    ],
  },
];

/** Ongoing roles first, then by most recent end, then by most recent start. */
export const experiences: Experience[] = [...experienceData].sort(
  (a, b) => latestEnd(b).localeCompare(latestEnd(a)) || latestStart(b).localeCompare(latestStart(a))
);

/* ------------------------------------------------------------------ */
/* Keahlian                                                            */
/* ------------------------------------------------------------------ */

const b = (si: Parameters<typeof brand>[0]) => brand(si, "h-3.5 w-3.5");
const l = (name: LucideName) => icon(name, "h-3.5 w-3.5");

export const skillGroups: { title: string; items: { name: string; svg: string }[] }[] = [
  {
    title: "Frontend",
    items: [
      { name: "Next.js", svg: b(siNextdotjs) },
      { name: "React", svg: b(siReact) },
      { name: "Vue", svg: b(siVuedotjs) },
      { name: "Tailwind CSS", svg: b(siTailwindcss) },
      { name: "Alpine.js", svg: b(siAlpinedotjs) },
      { name: "Bootstrap", svg: b(siBootstrap) },
      { name: "JavaScript", svg: b(siJavascript) },
      { name: "HTML5", svg: b(siHtml5) },
      { name: "CSS3", svg: b(siCss) },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Laravel", svg: b(siLaravel) },
      { name: "Livewire", svg: b(siLivewire) },
      { name: "PHP", svg: b(siPhp) },
      { name: "CodeIgniter", svg: b(siCodeigniter) },
      { name: "Node.js", svg: b(siNodedotjs) },
      { name: "Go", svg: b(siGo) },
      { name: "Fiber", svg: l("Zap") },
      { name: "C++", svg: b(siCplusplus) },
    ],
  },
  {
    title: "Mobile, Data & DevOps",
    items: [
      { name: "Flutter", svg: b(siFlutter) },
      { name: "Dart", svg: b(siDart) },
      { name: "MySQL", svg: b(siMysql) },
      { name: "PostgreSQL", svg: b(siPostgresql) },
      { name: "Docker", svg: b(siDocker) },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "VS Code", svg: l("Code") },
      { name: "Git", svg: b(siGit) },
      { name: "GitHub", svg: b(siGithub) },
      { name: "Figma", svg: b(siFigma) },
      { name: "Postman", svg: b(siPostman) },
      { name: "Laragon", svg: b(siLaragon) },
      { name: "XAMPP", svg: b(siXampp) },
      { name: "Canva", svg: l("Palette") },
    ],
  },
];

export const githubSvg = (cls?: string) => brand(siGithub, cls);

/* ------------------------------------------------------------------ */
/* Layanan                                                             */
/* ------------------------------------------------------------------ */

export const services: {
  id: string;
  title: L;
  description: L;
  icon: LucideName;
  features: L[];
}[] = [
  {
    id: "web",
    title: { id: "Pengembangan Web", en: "Web Development" },
    description: {
      id: "Aplikasi web modern yang responsif, cepat, dan nyaman digunakan di semua perangkat.",
      en: "Modern web applications that are responsive, fast, and pleasant to use on every device.",
    },
    icon: "Monitor",
    features: [
      { id: "Aplikasi web kustom (Next.js, Laravel)", en: "Custom web applications (Next.js, Laravel)" },
      { id: "Company profile & landing page bisnis", en: "Company profiles & business landing pages" },
      { id: "Optimasi performa & SEO", en: "Performance & SEO optimisation" },
      { id: "Integrasi layanan & API pihak ketiga", en: "Third-party service & API integrations" },
    ],
  },
  {
    id: "backend",
    title: { id: "Backend & Sistem Informasi", en: "Backend & Information Systems" },
    description: {
      id: "Logika server dan database yang aman serta siap berkembang mengikuti kebutuhan bisnis.",
      en: "Secure server logic and databases, ready to grow with your business.",
    },
    icon: "Server",
    features: [
      { id: "Sistem informasi, POS & e-commerce", en: "Information systems, POS & e-commerce" },
      "RESTful API",
      { id: "Desain & optimasi database", en: "Database design & optimisation" },
      { id: "Autentikasi dan hak akses", en: "Authentication and access control" },
    ],
  },
  {
    id: "mentoring",
    title: { id: "Mentoring & Private Tutor", en: "Mentoring & Private Tutoring" },
    description: {
      id: "Bimbingan 1-on-1 untuk menguasai pemrograman web dari dasar hingga siap kerja.",
      en: "1-on-1 guidance to master web programming, from the basics to job-ready.",
    },
    icon: "Lightbulb",
    features: [
      { id: "Belajar langsung lewat praktik", en: "Learning by doing" },
      { id: "Code review & best practices", en: "Code review & best practices" },
      { id: "Konsultasi skripsi / tugas akhir", en: "Thesis / final project consultation" },
      { id: "Persiapan karier & interview IT", en: "Career & IT interview preparation" },
    ],
  },
  {
    id: "partner",
    title: { id: "Konsultasi & Kolaborasi", en: "Consulting & Collaboration" },
    description: {
      id: "Partner teknis untuk merumuskan strategi produk dan membangun MVP dengan cepat.",
      en: "A technical partner to shape your product strategy and ship an MVP quickly.",
    },
    icon: "Handshake",
    features: [
      { id: "Analisis kebutuhan & strategi produk", en: "Requirements analysis & product strategy" },
      { id: "Pengembangan MVP", en: "MVP development" },
      { id: "Skema kemitraan yang fleksibel", en: "Flexible partnership models" },
      { id: "Dukungan teknis jangka panjang", en: "Long-term technical support" },
    ],
  },
];

export const processSteps: { title: L; description: L }[] = [
  {
    title: { id: "Diskusi", en: "Discovery" },
    description: {
      id: "Memahami tujuan, kebutuhan pengguna, dan batasan proyek Anda.",
      en: "Understanding your goals, your users' needs, and the project's constraints.",
    },
  },
  {
    title: { id: "Perancangan", en: "Design" },
    description: {
      id: "Menyusun alur, desain antarmuka, dan arsitektur sistem.",
      en: "Mapping the flows, interface design, and system architecture.",
    },
  },
  {
    title: { id: "Pengembangan", en: "Development" },
    description: {
      id: "Membangun secara bertahap dengan progres yang bisa Anda pantau.",
      en: "Building in stages, with progress you can follow along the way.",
    },
  },
  {
    title: { id: "Rilis & Dukungan", en: "Launch & Support" },
    description: {
      id: "Deploy, serah terima, dan pendampingan setelah aplikasi berjalan.",
      en: "Deployment, handover, and support once the application is live.",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Volunteer / Kepanitiaan                                             */
/* ------------------------------------------------------------------ */

const ASASI_NATIONAL: L = { id: "Acara Nasional ASASI", en: "ASASI National Event" };

/** `date` is "YYYY", "YYYY-MM" or "YYYY-MM-DD". Event titles are kept in their original language. */
export const volunteerItems: { title: L; date: string; organizer: L; file: string }[] = [
  {
    title: "Webinar: Cara Penulisan Proposal Hibah Penelitian Internasional",
    date: "2026-08-01",
    organizer: "Webinar Series ASASI",
    file: "/panitia/Sertifikat_PANITIA_Prima_Dzaky_Hibatulloh.pdf",
  },
  {
    title: "Webinar: Cara Mencari Mitra Luar Negeri untuk Penelitian Internasional",
    date: "2026-07-25",
    organizer: "Webinar Series ASASI",
    file: "/panitia/Sertifikat_PANITIA_Prima_Dzaky_Hibatulloh (1) copy.pdf",
  },
  {
    title: "Webinar: Cara Mencari Peluang Riset Internasional",
    date: "2026-07-18",
    organizer: "Webinar Series ASASI",
    file: "/panitia/Sertifikat_PANITIA_Prima_Dzaky_Hibatulloh (2) copy.pdf",
  },
  {
    title: { id: "Staf Divisi Publik & Relasi, Periode 2025/2026", en: "Public Relations Staff, 2025/2026 Term" },
    date: "2026-05-28",
    organizer: "Unsoed Football Club",
    file: "/panitia/sertifikat_organisasi.pdf",
  },
  {
    title: "Kupas Tuntas Perhitungan AK Dosen: Kenaikan Jabatan LK ke Guru Besar",
    date: "2026-05-23",
    organizer: ASASI_NATIONAL,
    file: "/panitia/Sertifikat_PANITIA_Prima_Dzaky_Hibatulloh (4).pdf",
  },
  {
    title: "Kupas Tuntas Perhitungan AK Dosen: Kenaikan Jabatan L ke LK",
    date: "2026-05-16",
    organizer: ASASI_NATIONAL,
    file: "/panitia/Sertifikat_PANITIA_Prima_Dzaky_Hibatulloh (2).pdf",
  },
  {
    title: "Kupas Tuntas Perhitungan AK Dosen: Kenaikan Jabatan AA ke Lektor",
    date: "2026-05-09",
    organizer: ASASI_NATIONAL,
    file: "/panitia/Sertifikat_PANITIA_Prima_Dzaky_Hibatulloh (3).pdf",
  },
  {
    title: "Webinar IndoCEISS: Kolaborasi Riset Menuju Riset Unggul Berdampak",
    date: "2026-05-09",
    organizer: "IndoCEISS & ASASI",
    file: "/panitia/Sertifikat_PANITIA_Prima_Dzaky_Hibatulloh (5).pdf",
  },
  {
    title: "Kupas Tuntas Perhitungan AK Dosen Terbaru",
    date: "2026-05-02",
    organizer: ASASI_NATIONAL,
    file: "/panitia/Sertifikat_PANITIA_Prima_Dzaky_Hibatulloh (1).pdf",
  },
  {
    title: "Soedirman National Football Competition (SNFC) 2025",
    date: "2025-11-14",
    organizer: { id: "UKM Unsoed FC · Staf Divisi Humas", en: "Unsoed FC · Public Relations Staff" },
    file: "/panitia/snfc-2025.pdf",
  },
  {
    title: "Maskrab Makrab 2025: United We Stand, United We Shine",
    date: "2025",
    organizer: { id: "HMIF UNSOED · Staf Divisi Keamanan", en: "HMIF UNSOED · Security Staff" },
    file: "/panitia/makrab-hmif-2025.pdf",
  },
  {
    title: "Informatics Championship 2024",
    date: "2024-10-27",
    organizer: { id: "HMIF UNSOED · Staf Divisi ATP", en: "HMIF UNSOED · Event, Transportation & Equipment Staff" },
    file: "/panitia/informatics-championship-2024.pdf",
  },
];
