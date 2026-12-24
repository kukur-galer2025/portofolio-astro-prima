/**
 * Koreksi data sertifikat dari Sanity, dicocokkan dengan isi file sertifikatnya.
 * Diterapkan di getCertificates() (src/lib/sanity.ts); data di Sanity tidak diubah.
 */

export type CertificateFix = {
  /** Judul di Sanity saat koreksi dibuat. Kalau judul di Sanity sudah diganti, koreksi judul & kategori tidak dipakai. */
  from: string;
  title?: string;
  category?: string;
  /** Hanya mengisi penerbit yang masih kosong di Sanity. */
  issuer?: string;
};

/** Kunci: _id dokumen sertifikat di Sanity. */
export const certificateFixes: Record<string, CertificateFix> = {
  UmGuD1IQAvVJaqcfk4c1mL: { from: "Accelerate Your Job Search with AI", issuer: "Google" },
  ujiJCNc7eSweiC6BkcxkP7: { from: "Belajar Dasar Al", title: "Belajar Dasar AI", issuer: "Dicoding Indonesia" },
  spHqqmydcEgMjkv8yFhPDG: { from: "Innovating with Google Cloud Artificial Intelligence", issuer: "Udacity" },
  ujiJCNc7eSweiC6BkNlfXN: { from: "Pengantar Big Data", issuer: "Ekoji Academy" },
  ujiJCNc7eSweiC6Bkcy6Gr: { from: "Sertifikat (Perlu Ditinjau)", title: "Basics of Cisco Networking", category: "Networking & Security", issuer: "LearnQuest" },
  spHqqmydcEgMjkv8y6YBTq: { from: "Laravel Additional Security", issuer: "Infosec" },
  UmGuD1IQAvVJaqcfk4i0mn: { from: "Laravel Protections", issuer: "Infosec" },
  UmGuD1IQAvVJaqcfk4iAE5: { from: "Laravel: Build RESTful API", title: "Secure Coding in Laravel (Specialization)", issuer: "Infosec" },
  ujiJCNc7eSweiC6BkNmXEf: { from: "Laravel: Configure, Validate, Authenticate and Authorize", issuer: "Infosec" },
  UmGuD1IQAvVJaqcfk4iJMP: { from: "Master Full-Stack Web Development with Laravel & PHP", issuer: "Board Infinity" },
  spHqqmydcEgMjkv8y6TxTV: { from: "Data Persistence and Firebase Integration", category: "Mobile Development", issuer: "Packt" },
  ujiJCNc7eSweiC6BkcyUQB: { from: "cloud-apps", title: "Developing Cloud-Native Applications with Microservices Architectures", issuer: "IBM SkillsBuild" },
  UmGuD1IQAvVJaqcfk4iRJZ: { from: "Advanced SQL Techniques in SQL Server", title: "Microsoft SQL Server (Professional Certificate)", issuer: "Microsoft" },
  UmGuD1IQAvVJaqcfk4idgP: { from: "Advanced SQL for Data Science", title: "Beyond Basic CSS: Typography, Color, Effects, & Animation", category: "Frontend Development", issuer: "University of California, Davis" },
  UmGuD1IQAvVJaqcfk4Y9P7: { from: "Data Manipulation and Transactions in SQL Server", issuer: "Microsoft" },
  UmGuD1IQAvVJaqcfk4id9t: { from: "Database Design and SQL", title: "Creating Basic Web Layouts", category: "Frontend Development", issuer: "University of California, Davis" },
  UmGuD1IQAvVJaqcfkEnpE1: { from: "Database MySQL : Pemula", title: "Database MySQL: Pemula sampai Mahir", issuer: "Programmer Zaman Now (Udemy)" },
  spHqqmydcEgMjkv8yFgmWY: { from: "Guide to Learn SQL with AI at DQLab", issuer: "DQLab" },
  spHqqmydcEgMjkv8y6Sd4i: { from: "Indexing, Performance Optimization & Functions in SQL Server", issuer: "Microsoft" },
  spHqqmydcEgMjkv8y6YZaQ: { from: "Introduction to SQL", title: "Advanced Web Layouts", category: "Frontend Development", issuer: "University of California, Davis" },
  ujiJCNc7eSweiC6BkNTbh5: { from: "Introduction to Structured Query Language (SQL)", issuer: "University of Michigan" },
  ujiJCNc7eSweiC6BkNTdQL: { from: "Relational Database Design and Advanced Querying", issuer: "Microsoft" },
  ujiJCNc7eSweiC6BkNnE8f: { from: "SQL Advanced Queries and Optimization", title: "Introduction to Web Development", category: "Frontend Development", issuer: "University of California, Davis" },
  spHqqmydcEgMjkv8y6ScFy: { from: "SQL Foundations", issuer: "Microsoft" },
  ujiJCNc7eSweiC6BkNn8wt: { from: "SQL for Data Analysis", title: "Prompt Engineering (Specialization)", category: "Artificial Intelligence & Data", issuer: "Vanderbilt University" },
  UmGuD1IQAvVJaqcfk4ierZ: { from: "The Complete SQL Bootcamp", title: "2025 C++ Programming: Beginners to Advanced for Developers", category: "Programming Fundamentals", issuer: "Toppers Bootcamp (Udemy)" },
  UmGuD1IQAvVJaqcfk4hYob: { from: "Animation with JavaScript and jQuery", issuer: "University of California, Davis" },
  spHqqmydcEgMjkv8y6YVbd: { from: "CSS: Web Page Layout - Usability and Accessibility", issuer: "University of London" },
  UmGuD1IQAvVJaqcfk4atVB: { from: "Developing Websites and Front-Ends with Bootstrap", issuer: "IBM" },
  UmGuD1IQAvVJaqcfkEoBAH: { from: "HTML-CSS", title: "Build Your First Web Pages With HTML and CSS | OpenClassrooms", issuer: "IBM SkillsBuild" },
  ujiJCNc7eSweiC6BkNlV9p: { from: "Interactivity with JavaScript and jQuery", issuer: "University of California, Davis" },
  UmGuD1IQAvVJaqcfk4iRvV: { from: "Introduction to CSS3", title: "Tailwind CSS (Specialization)", issuer: "Scrimba" },
  ujiJCNc7eSweiC6BkNmfkN: { from: "Introduction to Front-End Development", title: "Advanced MySQL Topics", category: "Database & SQL", issuer: "Meta" },
  UmGuD1IQAvVJaqcfk4hVyT: { from: "Introduction to HTML5", title: "JavaScript for Beginners (Specialization)", issuer: "University of California, Davis" },
  spHqqmydcEgMjkv8y6UOBX: { from: "JavaScript Basics", issuer: "University of California, Davis" },
  UmGuD1IQAvVJaqcfk4au77: { from: "Learn Bootstrap", issuer: "Scrimba" },
  spHqqmydcEgMjkv8y6YOnY: { from: "Learn HTML: Build Your First Website from Scratch", issuer: "LearnKartS" },
  spHqqmydcEgMjkv8y6YYjN: { from: "Learn Tailwind CSS", issuer: "Scrimba" },
  ujiJCNc7eSweiC6BkNVuAr: { from: "Master Responsive UI: Build & Refine Bootstrap Web Apps", issuer: "EDUCBA" },
  ujiJCNc7eSweiC6BkNW6QF: { from: "Programming Foundations with JavaScript, HTML and CSS", issuer: "Duke University" },
  spHqqmydcEgMjkv8y6XC1a: { from: "Programming with JavaScript", issuer: "Meta" },
  spHqqmydcEgMjkv8y6YUka: { from: "ReactJS and Tailwind CSS Fundamentals", issuer: "Packt" },
  UmGuD1IQAvVJaqcfk4asnp: { from: "Responsive Design in Bootstrap: Create a Landing Page", issuer: "Coursera" },
  spHqqmydcEgMjkv8y6YTId: { from: "Responsive Web Essentials: Design & Navigation", issuer: "Scrimba" },
  spHqqmydcEgMjkv8y6YWLl: { from: "Tailwind CSS From Scratch - Learn by Building Projects", issuer: "Packt" },
  UmGuD1IQAvVJaqcfk4iT3x: { from: "Tailwind CSS Mastery: Modern UI Design & Responsive Layouts", issuer: "LearnKartS" },
  UmGuD1IQAvVJaqcfk4iVwn: { from: "Tailwind CSS Practice Projects", issuer: "Scrimba" },
  ujiJCNc7eSweiC6BkNmm75: { from: "Web Dev: Page Layout and Complex Style Rules", issuer: "Logical Operations" },
  spHqqmydcEgMjkv8y6YcPi: { from: "Web Development Bootcamp", title: "HTML, CSS dan JavaScript: Pemula sampai Mahir", issuer: "Programmer Zaman Now (Udemy)" },
  ujiJCNc7eSweiC6BkcyV75: { from: "css", title: "Learn CSS Tutorial | w3schools", issuer: "IBM SkillsBuild" },
  spHqqmydcEgMjkv8y6To6H: { from: "Advanced Kotlin for Multi- Platform Development", title: "Advanced Kotlin for Multi-Platform Development", issuer: "Board Infinity" },
  ujiJCNc7eSweiC6BkNW8Qf: { from: "Apply Advanced Dart Programming for Scalable Applications", issuer: "EDUCBA" },
  spHqqmydcEgMjkv8y6TvOL: { from: "Build an Android Calculator App Using Kotlin", issuer: "EDUCBA" },
  UmGuD1IQAvVJaqcfk4bOE5: { from: "Building Flutter Apps - Part 1", title: "Apply Kotlin to Build Real-World Android Apps (Specialization)", issuer: "EDUCBA" },
  ujiJCNc7eSweiC6BkNWHuR: { from: "Building Flutter Apps - Part 2", title: "Developing Mobile Apps with Flutter (Specialization)", issuer: "IBM & SkillUp" },
  UmGuD1IQAvVJaqcfk4bQHR: { from: "Dart Programming Essentials", title: "Flutter & Dart - Complete App Development Course (Specialization)", issuer: "Packt" },
  UmGuD1IQAvVJaqcfk4bFU9: { from: "Design and Build Advanced Android Apps with Kotlin", issuer: "EDUCBA" },
  spHqqmydcEgMjkv8y6U0th: { from: "Flutter & Dart - Advanced UI Development", title: "Apply Flutter App Development From Beginner to Advanced (Specialization)", issuer: "EDUCBA" },
  spHqqmydcEgMjkv8y6TqG3: { from: "Getting Started with Flutter & Dart", issuer: "Packt" },
  ujiJCNc7eSweiC6BkNW7o3: { from: "Kotlin For Beginners: Data Types and Conditional Expressions", issuer: "Coursera" },
  UmGuD1IQAvVJaqcfk4bE01: { from: "Master Kotlin Programming Fundamentals and OOP Concepts", issuer: "EDUCBA" },
  spHqqmydcEgMjkv8y6Too6: { from: "Programming Fundamentals in Kotlin", issuer: "Meta" },
  UmGuD1IQAvVJaqcfk4b26z: { from: "Programming Mobile Devices", issuer: "BITS Pilani" },
  spHqqmydcEgMjkv8y6U1g8: { from: "State Management in Flutter", title: "Apply Dart Programming from Fundamentals to Advanced (Specialization)", issuer: "EDUCBA" },
  ujiJCNc7eSweiC6BkcyX7V: { from: "kotlin", title: "Pemrograman Kotlin: Pemula sampai Mahir", issuer: "Programmer Zaman Now (Udemy)" },
  spHqqmydcEgMjkv8y6YRP0: { from: "CCNA Foundations – Networking Basics and Cisco IOS Essentials", issuer: "Packt" },
  UmGuD1IQAvVJaqcfkEo4un: { from: "CCNA: Networking Basics, Switching, Addressing and Routing", title: "CCNA: Networking Basics, Switching, Addressing, and Routing", issuer: "Logical Operations" },
  ujiJCNc7eSweiC6BkcyVsH: { from: "Cisco Dasar", issuer: "ID-Networkers (IDN.ID)" },
  UmGuD1IQAvVJaqcfkEoBgn: { from: "Jaringan Komputer Dasar", issuer: "ID-Networkers (IDN.ID)" },
  ujiJCNc7eSweiC6Bkcxocp: { from: "Network Architecture Fundamentals", issuer: "Cisco" },
  ujiJCNc7eSweiC6Bkcxkt9: { from: "Network Fundamental", issuer: "Aguna Course" },
  ujiJCNc7eSweiC6BkNTi3n: { from: "Security, Maintenance & Integration with BI Tools", category: "Database & SQL", issuer: "Microsoft" },
  spHqqmydcEgMjkv8y6Y1ew: { from: "Web Security untuk Penetration Tester & Bug Bounty Hunter", title: "Web Security untuk Penetration Tester dan Bug Bounty Hunter", issuer: "BuildWithAngga" },
  ujiJCNc7eSweiC6Bkd8Kxh: { from: "Finalis Pekan Kreativitas Mahasiswa (PKM)", title: "Finalis Gelora PKM Fakultas Teknik 2024", issuer: "Fakultas Teknik Universitas Jenderal Soedirman" },
  spHqqmydcEgMjkv8yFmyFb: { from: "Medali Emas Olimpiade Matematika IASC 2023", issuer: "Braindicator Indonesia" },
  UmGuD1IQAvVJaqcfkEvraT: { from: "Medali Emas Olimpiade Nasional Prestasi Akademik (ONPA) 2023 - Matematika", issuer: "Prestige" },
  UmGuD1IQAvVJaqcfkEvp61: { from: "Peringkat 1 Paralel SMKN 2 Cilacap", title: "Peringkat 1 Umum Kelas XII SMK Negeri 2 Cilacap 2022/2023", issuer: "SMK Negeri 2 Cilacap" },
  UmGuD1IQAvVJaqcfkEvpOz: { from: "Peserta Lomba Cipta Cerpen Nasional", title: "Peserta Lomba Poster dan Cerpen Tingkat Nasional", issuer: "Universitas Kristen Maranatha" },
  spHqqmydcEgMjkv8yFmzMn: { from: "Sertifikat Kompetensi Keahlian", title: "Sertifikat Kompetensi Teknik Kendaraan Ringan Otomotif", issuer: "SMK Negeri 2 Cilacap & PT Armada International Motor Isuzu Cilacap" },
  spHqqmydcEgMjkv8y6XtMb: { from: "Digital Leadership", issuer: "Ekoji Academy" },
  UmGuD1IQAvVJaqcfk4htOr: { from: "Digital Mindset", issuer: "Ekoji Academy" },
  ujiJCNc7eSweiC6BkNlg5h: { from: "Digital Transformation", issuer: "Ekoji Academy" },
  spHqqmydcEgMjkv8y6XyJM: { from: "Generasi Muda Bertalenta Digital", title: "Digital Mindset: Generasi Muda Indonesia", issuer: "Ekoji Academy" },
  ujiJCNc7eSweiC6BkNls8D: { from: "Innovation & Design Thinking", title: "Innovation", issuer: "Ekoji Academy" },
  ujiJCNc7eSweiC6BkNlknR: { from: "Pengembangan Karir Pribadi", issuer: "Ekoji Academy" },
  ujiJCNc7eSweiC6BkNljtf: { from: "Personal Branding", issuer: "Ekoji Academy" },
  UmGuD1IQAvVJaqcfk4hg1h: { from: "Revolusi Industri 4.0", issuer: "Ekoji Academy" },
  UmGuD1IQAvVJaqcfkEo9oH: { from: "Sertifikat (Perlu Ditinjau)", title: "Build a Small Simulated Network With Cisco Packet Tracer", category: "Networking & Security", issuer: "Coursera" },
  spHqqmydcEgMjkv8yFhDLV: { from: "Sertifikat (Perlu Ditinjau)", title: "Introduction to Networking", category: "Networking & Security", issuer: "NVIDIA" },
  spHqqmydcEgMjkv8yFhI92: { from: "Sertifikat (Perlu Ditinjau)", title: "Configure and Test Basic Network Connectivity", category: "Networking & Security", issuer: "Coursera" },
  UmGuD1IQAvVJaqcfk4hefh: { from: "Sertifikat Penyelesaian Program Digital", title: "IT Risk Management", issuer: "Ekoji Academy" },
  spHqqmydcEgMjkv8y6TnJq: { from: "Getting Started with Git and GitHub", issuer: "IBM" },
  ujiJCNc7eSweiC6BkNnKR5: { from: "Principles of Computing (Part 1)", title: "ChatGPT Advanced Data Analysis", category: "Artificial Intelligence & Data", issuer: "Vanderbilt University" },
  ujiJCNc7eSweiC6BkNnNpJ: { from: "Principles of Computing (Part 2)", title: "Trustworthy Generative AI", category: "Artificial Intelligence & Data", issuer: "Vanderbilt University" },
  ujiJCNc7eSweiC6BkNmge9: { from: "Programming with Python - Basics", title: "Database Structures and Management with MySQL", category: "Database & SQL", issuer: "Meta" },
  UmGuD1IQAvVJaqcfk4ij6P: { from: "Python Programming Essentials", title: "Prompt Engineering for ChatGPT", category: "Artificial Intelligence & Data", issuer: "Vanderbilt University" },
  UmGuD1IQAvVJaqcfk4hukr: { from: "Udacity Tech Skills Certificate", title: "Generative AI Fundamentals with Google Cloud", category: "Artificial Intelligence & Data", issuer: "Udacity" },
  spHqqmydcEgMjkv8y6U1wH: { from: "Agile Project Management", issuer: "Google" },
  UmGuD1IQAvVJaqcfk4bw8n: { from: "Capstone: Applying Project Management in the Real World", issuer: "Google" },
  ujiJCNc7eSweiC6BkNbVgr: { from: "Foundations of Project Management", title: "Google Project Management (Professional Certificate)", issuer: "Google" },
  spHqqmydcEgMjkv8y6UICC: { from: "Project Execution: Running the Project", issuer: "Google" },
  ujiJCNc7eSweiC6BkNXfe9: { from: "Project Initiation: Starting a Successful Project", issuer: "Google" },
  spHqqmydcEgMjkv8y6UNFs: { from: "Project Planning: Putting It All Together", issuer: "Google" },
};

/**
 * Salinan ganda: _id salinan → _id sertifikat yang ditampilkan.
 * Salinan disembunyikan hanya selama sertifikat utamanya masih ada di Sanity.
 */
export const duplicateCertificates: Record<string, string> = {
  spHqqmydcEgMjkv8yFhHRD: "ujiJCNc7eSweiC6BkNbVgr", // Google Project Management (Professional Certificate)
  UmGuD1IQAvVJaqcfkEoA7F: "UmGuD1IQAvVJaqcfk4hukr", // Generative AI Fundamentals with Google Cloud
  ujiJCNc7eSweiC6BkcxnJJ: "UmGuD1IQAvVJaqcfk4hukr", // Generative AI Fundamentals with Google Cloud
  spHqqmydcEgMjkv8yFhHB4: "UmGuD1IQAvVJaqcfk4ij6P", // Prompt Engineering for ChatGPT
  UmGuD1IQAvVJaqcfkEnrMn: "UmGuD1IQAvVJaqcfk4bw8n", // Capstone: Applying Project Management in the Real World
  UmGuD1IQAvVJaqcfkEnryj: "spHqqmydcEgMjkv8y6UICC", // Project Execution: Running the Project
  UmGuD1IQAvVJaqcfkEo3LF: "ujiJCNc7eSweiC6BkNTi3n", // Security, Maintenance & Integration with BI Tools
  UmGuD1IQAvVJaqcfkEoAI5: "spHqqmydcEgMjkv8yFhPDG", // Innovating with Google Cloud Artificial Intelligence
  spHqqmydcEgMjkv8yFgntt: "UmGuD1IQAvVJaqcfkEoBgn", // Jaringan Komputer Dasar
  spHqqmydcEgMjkv8yFgps8: "spHqqmydcEgMjkv8y6U1wH", // Agile Project Management
  spHqqmydcEgMjkv8yFgrMO: "UmGuD1IQAvVJaqcfk4bw8n", // Capstone: Applying Project Management in the Real World
  spHqqmydcEgMjkv8yFgukH: "UmGuD1IQAvVJaqcfk4c1mL", // Accelerate Your Job Search with AI
  spHqqmydcEgMjkv8yFh4J2: "ujiJCNc7eSweiC6BkNXfe9", // Project Initiation: Starting a Successful Project
  spHqqmydcEgMjkv8yFh4yY: "spHqqmydcEgMjkv8y6YRP0", // CCNA Foundations – Networking Basics and Cisco IOS Essentials
  ujiJCNc7eSweiC6BkcxlVl: "ujiJCNc7eSweiC6BkcyVsH", // Cisco Dasar
  spHqqmydcEgMjkv8yFgq8H: "ujiJCNc7eSweiC6BkNTdQL", // Relational Database Design and Advanced Querying
  ujiJCNc7eSweiC6Bkcy1dP: "UmGuD1IQAvVJaqcfk4Y9P7", // Data Manipulation and Transactions in SQL Server
  UmGuD1IQAvVJaqcfkEo5ZR: "ujiJCNc7eSweiC6BkNmge9", // Database Structures and Management with MySQL
  UmGuD1IQAvVJaqcfkEnr6X: "ujiJCNc7eSweiC6BkNTbh5", // Introduction to Structured Query Language (SQL)
  spHqqmydcEgMjkv8yFh91x: "spHqqmydcEgMjkv8y6ScFy", // SQL Foundations
  ujiJCNc7eSweiC6BkcyHTt: "spHqqmydcEgMjkv8y6Sd4i", // Indexing, Performance Optimization & Functions in SQL Server
  UmGuD1IQAvVJaqcfkEo4Ir: "UmGuD1IQAvVJaqcfk4iRJZ", // Microsoft SQL Server (Professional Certificate)
  spHqqmydcEgMjkv8yFgoZP: "ujiJCNc7eSweiC6BkcyX7V", // Pemrograman Kotlin: Pemula sampai Mahir
  ujiJCNc7eSweiC6BkcxjVL: "spHqqmydcEgMjkv8y6YcPi", // HTML, CSS dan JavaScript: Pemula sampai Mahir
  spHqqmydcEgMjkv8yFgoA2: "ujiJCNc7eSweiC6BkcyV75", // Learn CSS Tutorial | w3schools
  ujiJCNc7eSweiC6BkcyQ8B: "UmGuD1IQAvVJaqcfk4idgP", // Beyond Basic CSS: Typography, Color, Effects, & Animation
  UmGuD1IQAvVJaqcfkEo4jx: "ujiJCNc7eSweiC6BkNmfkN", // Advanced MySQL Topics
  UmGuD1IQAvVJaqcfkEo5v7: "ujiJCNc7eSweiC6BkNnE8f", // Introduction to Web Development
  spHqqmydcEgMjkv8yFgorr: "spHqqmydcEgMjkv8y6Y1ew", // Web Security untuk Penetration Tester dan Bug Bounty Hunter
  spHqqmydcEgMjkv8yFgpZg: "spHqqmydcEgMjkv8y6YRP0", // CCNA Foundations – Networking Basics and Cisco IOS Essentials
  spHqqmydcEgMjkv8yFguND: "ujiJCNc7eSweiC6BkNnNpJ", // Trustworthy Generative AI
  spHqqmydcEgMjkv8yFhHoH: "spHqqmydcEgMjkv8y6UNFs", // Project Planning: Putting It All Together
  ujiJCNc7eSweiC6Bkcxo8n: "ujiJCNc7eSweiC6BkNnKR5", // ChatGPT Advanced Data Analysis
  ujiJCNc7eSweiC6Bkcy0wV: "spHqqmydcEgMjkv8y6YZaQ", // Advanced Web Layouts
  ujiJCNc7eSweiC6BkcyPr1: "UmGuD1IQAvVJaqcfk4id9t", // Creating Basic Web Layouts
  UmGuD1IQAvVJaqcfkEnp3B: "UmGuD1IQAvVJaqcfk4ierZ", // 2025 C++ Programming: Beginners to Advanced for Developers
};

/** File pengganti untuk sertifikat Sanity: _id → file di public/. File aslinya di Sanity tidak dipakai di situs. */
export const certificateFiles: Record<string, string> = {
  UmGuD1IQAvVJaqcfkEvp61: "/sertifikat/peringkat-1-smkn2-cilacap-2023.pdf", // data pribadi siswa lain ditutup
  spHqqmydcEgMjkv8yFmzMn: "/sertifikat/kompetensi-tkro-2023.pdf", // NISN ditutup
  ujiJCNc7eSweiC6Bkd8Kxh: "/sertifikat/finalis-gelora-pkm-2024.pdf", // NIP & NIM penandatangan ditutup
  spHqqmydcEgMjkv8y6Y1ew: "/sertifikat/web-security-buildwithangga.pdf", // file di Sanity rusak di bagian awal
};

/** Sertifikat yang filenya disimpan di public/sertifikat, bukan di Sanity. */
export const localCertificates = [
  {
    _id: "local-lulusan-terbaik",
    title: "Lulusan Terbaik Jurusan Informatika, Fakultas Teknik UNSOED – Desember 2026",
    issuer: "Fakultas Teknik Universitas Jenderal Soedirman",
    category: "Prestasi",
    fileUrl: "/sertifikat/lulusan-terbaik-informatika-unsoed-2026.pdf",
  },
  {
    _id: "local-toep",
    title: "Test of English Proficiency (TOEP) – Score 515",
    issuer: "Pusat Layanan Tes Indonesia (PLTI) & TEFLIN",
    category: "Professional Development",
    fileUrl: "/sertifikat/toep.pdf",
  },
  {
    _id: "local-tpda",
    title: "Tes Potensi Dasar Akademik (TPDA) – Nilai 579",
    issuer: "Pusat Layanan Tes Indonesia (PLTI) & HIMPSI",
    category: "Professional Development",
    fileUrl: "/sertifikat/tpda.pdf",
  },
  {
    _id: "local-futsal-unaic",
    title: "Juara 1 Futsal SMA/SMK se-Kabupaten Cilacap – UNAIC Championship I (2022)",
    issuer: "UKM Olahraga Universitas Al-Irsyad Cilacap",
    category: "Prestasi",
    fileUrl: "/sertifikat/juara-1-futsal-unaic-2022.pdf",
  },
  {
    _id: "local-pkl",
    title: "Praktik Kerja Lapangan (PKL) Teknik Kendaraan Ringan Otomotif – Dinamo Elly Pasundan",
    issuer: "SMK Negeri 2 Cilacap",
    category: "Professional Development",
    fileUrl: "/sertifikat/pkl-smkn2-cilacap-2022.pdf",
  },
  {
    _id: "local-hardiknas",
    title: "Webinar Hari Pendidikan Nasional 2024: Pemantapan Nilai-nilai Kebangsaan",
    issuer: "Kolaborasi Dosen Nusantara (KDN) Kalimantan Selatan",
    category: "Professional Development",
    fileUrl: "/sertifikat/webinar-hardiknas-kdn-2024.pdf",
  },
  {
    _id: "local-seeo",
    title: "Seminar Nasional Kewirausahaan SEEO 2024",
    issuer: "Soedirman Engineering Entrepreneurship Organization (SEEO)",
    category: "Professional Development",
    fileUrl: "/sertifikat/seminar-kewirausahaan-seeo-2024.pdf",
  },
  {
    _id: "local-pkkm",
    title: "Pengembangan Karakter dan Kepribadian Mahasiswa (PKKM) 2023 – Nilai 97,08 (A)",
    issuer: "Universitas Jenderal Soedirman",
    category: "Professional Development",
    fileUrl: "/sertifikat/pkkm-unsoed-2023.pdf",
  },
  {
    _id: "local-desain-hmif",
    title: "Pelatihan Desain I 2024: Exporting Local Creativity to Take the Opportunity",
    issuer: "Himpunan Mahasiswa Informatika (HMIF) UNSOED",
    category: "Professional Development",
    fileUrl: "/sertifikat/pelatihan-desain-hmif-2024.pdf",
  },
];
