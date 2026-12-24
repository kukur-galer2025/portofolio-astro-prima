// UI strings shared by several components. Page-specific copy lives next to its page.
import type { Lang } from ".";

const id = {
  "meta.title": "Prima Dzaky Hibatulloh — Full-Stack Web Developer",
  "meta.description":
    "Portofolio Prima Dzaky Hibatulloh, Full-Stack Web Developer dan fresh graduate S1 Informatika UNSOED (IPK 3.94), Lulusan Terbaik Fakultas Teknik. Pengembangan web, sistem informasi, dan konsultasi IT.",
  skip: "Lewati ke konten",
  "nav.home": "Beranda",
  "nav.main": "Navigasi utama",
  "nav.mobile": "Navigasi mobile",
  "nav.contact": "Kontak",
  "nav.theme": "Ganti tema terang/gelap",
  "nav.menuOpen": "Buka menu",
  "nav.menuClose": "Tutup menu",
  "nav.lang": "Bahasa",
  "nav.langSwitch": "Read in English",
  cta: "Hubungi Saya",
  "footer.rights": "Hak cipta dilindungi.",
  "footer.cv": "Lihat CV",
  "banner.title": "Punya proyek yang ingin diwujudkan?",
  "banner.text":
    "Ceritakan kebutuhan Anda — saya akan membantu merumuskan solusi yang tepat, dari perencanaan hingga aplikasi siap digunakan.",
  "banner.start": "Mulai Diskusi",
  "banner.email": "Kirim Email",
  seeAll: "Lihat semua",
  current: "Saat ini",
  more: "…lainnya",
  less: "Tampilkan lebih sedikit",
  skills: "Keahlian",
  proof: "Lihat sertifikat",
  "project.copyright": "Hak cipta tercatat",
  "project.preview": "Tampilan",
  "project.demo": "Lihat Demo",
  "project.code": "Kode",
  gpa: "IPK",
  graduated: "Lulus",
  graduate: "Lulusan",
};

const en: Record<keyof typeof id, string> = {
  "meta.title": "Prima Dzaky Hibatulloh — Full-Stack Web Developer",
  "meta.description":
    "Portfolio of Prima Dzaky Hibatulloh, Full-Stack Web Developer and fresh Informatics graduate of UNSOED, Indonesia (GPA 3.94), Best Graduate of the Faculty of Engineering. Web development, information systems, and IT consulting.",
  skip: "Skip to content",
  "nav.home": "Home",
  "nav.main": "Main navigation",
  "nav.mobile": "Mobile navigation",
  "nav.contact": "Contact",
  "nav.theme": "Toggle light/dark theme",
  "nav.menuOpen": "Open menu",
  "nav.menuClose": "Close menu",
  "nav.lang": "Language",
  "nav.langSwitch": "Baca dalam Bahasa Indonesia",
  cta: "Get in Touch",
  "footer.rights": "All rights reserved.",
  "footer.cv": "View CV",
  "banner.title": "Have a project in mind?",
  "banner.text": "Tell me what you need — I'll help you shape the right solution, from planning to a ready-to-use application.",
  "banner.start": "Start a Conversation",
  "banner.email": "Send an Email",
  seeAll: "View all",
  current: "Present",
  more: "…more",
  less: "Show less",
  skills: "Skills",
  proof: "View certificate",
  "project.copyright": "Registered copyright",
  "project.preview": "Screenshot of",
  "project.demo": "Live Demo",
  "project.code": "Code",
  gpa: "GPA",
  graduated: "Graduated",
  graduate: "Graduate",
};

const ui = { id, en };
export type UiKey = keyof typeof id;

export const useT = (lang: Lang) => (key: UiKey) => ui[lang][key];
