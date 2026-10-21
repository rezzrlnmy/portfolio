export interface ProjectImpact {
  label: string;
  value: string;
}

export interface ProjectLinks {
  github?: string;
  demo?: string;
  spec?: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: "ai" | "distributed" | "infra";
  featured: boolean;
  year: string;
  summary: string;
  role: string;
  impact: ProjectImpact[];
  stack: string[];
  architectureDiagram?: string;
  problem: string;
  solution: string;
  highlights: string[];
  links: ProjectLinks;
}

export interface Experience {
  period: string;
  role: string;
  organization: string;
  type: string;
  location: string;
  description: string;
  accomplishments: string[];
  technologies: string[];
}

export interface Philosophy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  axiom: string;
}

export interface TechnicalSkillGroup {
  category: string;
  description: string;
  items: {
    name: string;
    level: "Advanced" | "Production" | "Core";
    note: string;
  }[];
}

export interface TechnicalNote {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  summary: string;
  keyTakeaway: string;
  content: string[];
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Reja Irawan Alam Syah",
    shortName: "rezz",
    title: "Developer & Founder",
    descriptor:
      "Suka bikin aplikasi, game, dan tools — dari bahasa pemrograman sendiri sampai game horror",
    availability: "Terbuka buat kolaborasi project",
    statusBadge: "TERBUKA UNTUK KOLABORASI",
    timezone: "Asia/Jakarta (WIB)",
    location: "Banten, Indonesia",
    email: "rezzstck@gmail.com",
    telegramHandle: "@gracxq",
    telegram: "https://t.me/gracxq",
    github: "https://github.com/rezzylrn",
    website: "https://rln.web.id",
    metrics: [
      { label: "Tahun ngoding", value: "4+" },
      { label: "Project selesai", value: "12" },
      { label: "Bahasa dipakai", value: "6" },
      { label: "Studio", value: "RakyatId" },
    ],
    manifesto:
      "Siswa SMK kimia farmasi yang lebih banyak ngoding daripada ngoperasiin lab. Bikin game dengan Godot, tools dengan Node.js dan Python, main-main dengan C/C++, sampai bikin bahasa pemrograman sendiri. Founder DarkSecretNetwork (jasa IT) dan studio game RakyatId.",
  },

  skills: [
    {
      category: "Bahasa & Tools",
      description:
        "Bahasa pemrograman yang dipakai sehari-hari untuk project pribadi.",
      items: [
        { name: "JavaScript / Node.js", level: "Advanced", note: "Express.js, bot Discord, tooling, backend REST" },
        { name: "Python", level: "Production", note: "Otomasi, scraping, script server, tooling harian" },
        { name: "C / C++", level: "Production", note: "Optimasi native Android, low-level programming" },
        { name: "PAWN", level: "Advanced", note: "Scripting game server SA-MP / open.mp" },
        { name: "GDScript", level: "Production", note: "Game 2D & 3D dengan Godot 4" },
      ],
    },
    {
      category: "Game & Mobile",
      description:
        "Bikin game dan aplikasi mobile, dari prototipe sampai jadi APK.",
      items: [
        { name: "Godot 4", level: "Advanced", note: "Game horror 3D, fighting 2D, eksperimen 3D" },
        { name: "Android Native", level: "Production", note: "Build APK manual, launcher native, modding" },
        { name: "Flutter", level: "Core", note: "Target output compiler gapk" },
        { name: "C++ / NDK", level: "Core", note: "Optimasi native, SA-MP Mobile Launcher" },
      ],
    },
    {
      category: "Web & Backend",
      description: "Backend sederhana yang jalan dengan baik dan murah di-hosting.",
      items: [
        { name: "Express.js", level: "Advanced", note: "REST API, toko online, panel admin" },
        { name: "SQLite / better-sqlite3", level: "Production", note: "Database lokal untuk app kecil-menengah" },
        { name: "Next.js", level: "Production", note: "Website portfolio dan portal belajar" },
        { name: "Linux", level: "Advanced", note: "Server management, scripting, deployment" },
      ],
    },
  ] as TechnicalSkillGroup[],

  philosophies: [
    {
      id: "simple-first",
      index: "01",
      title: "Simple dulu",
      subtitle: "Fitur minimal yang jalan lebih baik dari yang banyak tapi setengah jadi.",
      description:
        "Lebih baik sedikit fitur tapi benar-benar jalan, daripada banyak fitur tapi semua ngambang.",
      axiom: "Selesaikan yang kecil dengan benar sebelum menambah yang baru.",
    },
    {
      id: "learn-by-building",
      index: "02",
      title: "Belajar dengan bikin",
      subtitle: "Nonton tutorial nggak cukup — harus ada project nyata.",
      description:
        "Setiap skill dipelajari lewat project nyata: mau paham compiler? Bikin bahasa sendiri. Mau paham game 3D? Bikin game horror.",
      axiom: "Project jalan adalah bukti belajar.",
    },
    {
      id: "ship-it",
      index: "03",
      title: "Yang penting rilis",
      subtitle: "Software yang nggak dirilis cuma jadi ide.",
      description:
        "Project yang dikerjakan sampai bisa dipakai orang lebih berharga daripada yang sempurna tapi nggak pernah keluar dari lokal.",
      axiom: "Rilis dulu, sempurnakan kemudian.",
    },
  ] as Philosophy[],

  experience: [
    {
      period: "2024 - Sekarang",
      role: "Founder",
      organization: "DarkSecretNetwork",
      type: "Jasa IT",
      location: "Indonesia",
      description:
        "Mendirikan DarkSecretNetwork, jasa IT kecil-kecilan: bikinin website, tools, dan bot Discord buat yang butuh.",
      accomplishments: [
        "Bikin dan jalankan DarkSecretNetwork Store (tokonya)",
        "Bot Discord penampung saran update (DarkSecretAsistent#1491)",
        "Terima request bikin tools dan bot Discord",
      ],
      technologies: ["Node.js", "Express.js", "Discord.js", "SQLite"],
    },
    {
      period: "2023 - Sekarang",
      role: "Game Developer",
      organization: "RakyatId",
      type: "Studio game",
      location: "Indonesia",
      description:
        "Studio game kecil milik sendiri, fokus bikin game Android dengan Godot 4: game horror 3D, fighting 2D, dan eksperimen lainnya.",
      accomplishments: [
        "SEPI / PULANG — horror 3D first-person untuk Android",
        "Teror Malam — game horror 3D ala Slender",
        "Konoha Fighter — game fighting 2D",
      ],
      technologies: ["Godot 4", "GDScript", "Android"],
    },
    {
      period: "2023 - Sekarang",
      role: "Siswa SMK",
      organization: "SMK Islam Bintang Cendekia",
      type: "Sekolah",
      location: "Banten, Indonesia",
      description:
        "Kelas 11, jurusan kimia farmasi. Di luar jam sekolah, self-taught belajar programming dan bikin project sendiri.",
      accomplishments: [
        "Belajar programming otodidak sejak SMP",
        "Bikin bahasa pemrograman sendiri (gapk)",
        "Gabungkan ilmu sekolah dengan programming lewat project SmartMedika",
      ],
      technologies: ["JavaScript", "Python", "C", "C++", "PAWN", "Flutter"],
    },
  ] as Experience[],

  technicalNotes: [
    {
      id: "note-gapk",
      title: "Kenapa bikin bahasa pemrograman sendiri",
      date: "2026",
      readTime: "2 mnt",
      category: "gapk",
      summary:
        "Proses di balik gapk: bahasa deklaratif ala-Go yang compile jadi aplikasi mobile.",
      keyTakeaway:
        "Bikin compiler itu nggak sesulit kelihatannya kalau mulai dari transpiler — target Flutter dulu, baru Kotlin.",
      content: [
        "Buat gapk, pendekatannya transpiler: parse file .gapk, hasilkan kode Flutter atau Kotlin Compose, lalu biarkan toolchain yang ada yang build jadi APK.",
        "Hasilnya: nggak perlu belajar Dart atau Kotlin buat bikin UI mobile sederhana, tapi hasil akhirnya tetap aplikasi native.",
      ],
    },
    {
      id: "note-automated-apk",
      title: "Build APK tanpa Android Studio",
      date: "2025",
      readTime: "2 mnt",
      category: "Android",
      summary:
        "Bikin APK langsung dari terminal atau server tanpa Android Studio, pakai aapt2, d8, apksigner.",
      keyTakeaway:
        "aapt2 + d8 + apksigner cukup untuk build APK full — gradle cuma convenience, bukan keharusan.",
      content: [
        "Toolchain dasar Android build system bisa dipanggil manual: aapt2 untuk resource dan link, d8 untuk dex, apksigner untuk signing.",
        "Cara ini bikin build bisa jalan di server murah atau VM, tanpa IDE, dan bisa di-automasi penuh.",
      ],
    },
  ] as TechnicalNote[],
};
