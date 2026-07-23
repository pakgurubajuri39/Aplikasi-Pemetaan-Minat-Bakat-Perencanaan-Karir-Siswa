import { GayaBelajarType, GayaBelajarScore, RIASECScore } from '../types';

export interface VakStudyStrategy {
  title: string;
  badgeColor: string;
  summary: string;
  coreTechniques: string[];
  environmentTips: string;
  examPrepTips: string;
}

export interface RiasecCareerItem {
  id: string;
  title: string;
  hollandCodeMatch: string;
  matchScore: number; // 0-100
  description: string;
  keySkills: string[];
  recommendedMajors: string[];
  growthProspect: string;
}

/**
 * Returns personalized study strategies based on VAK Learning Style profile
 */
export function getVakStudyStrategies(
  dominant: GayaBelajarType,
  scores: GayaBelajarScore
): VakStudyStrategy {
  if (dominant === 'Visual' || scores.visual >= Math.max(scores.auditori, scores.kinestetik)) {
    return {
      title: 'Strategi Belajar Pembelajar Visual',
      badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
      summary:
        'Siswa tipe Visual menyerap informasi paling cepat melalui asosiasi gambar, bagan, diagram, peta konsep, dan penggunaan warna-warni dalam catatan.',
      coreTechniques: [
        'Gunakan Mind Mapping dan diagram alur warna-warni (stabilo/spidol) untuk menghubungkan konsep.',
        'Ubah teks bacaan yang panjang menjadi infografis ringkas atau garis waktu (timeline).',
        'Gunakan flashcard visual dengan gambar atau simbol ilustratif untuk menghafal istilah.',
        'Duduk di barisan depan kelas agar dapat melihat papan tulis dan slide presentasi guru secara jelas.',
        'Tonton video edukasi beranimasi atau dokumenter berdurasi pendek untuk memperkuat pemahaman.'
      ],
      environmentTips:
        'Ruang belajar yang rapi, terang, bersih dari gangguan visual (meja berantakan), dan menggunakan pencahayaan lampu yang memadai.',
      examPrepTips:
        'Visualisasikan kembali posisi rumus/catatan di halaman buku saat menjawab soal ujian, buat rangkuman 1 halaman penuh gambar/skema.'
    };
  }

  if (dominant === 'Auditori' || scores.auditori >= Math.max(scores.visual, scores.kinestetik)) {
    return {
      title: 'Strategi Belajar Pembelajar Auditori',
      badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
      summary:
        'Siswa tipe Auditori paling efektif belajar dengan mendengarkan penjelasan langsung, diskusi kelompok, membaca dengan suara nyaring, serta rekam suara.',
      coreTechniques: [
        'Rekam penjelasan guru atau rangkuman materi sendiri di ponsel, lalu dengarkan kembali saat waktu luang.',
        'Membaca materi pelajaran dengan suara nyaring (reading aloud) untuk mengaktifkan memori pendengaran.',
        'Gunakan metode Feynman: jelaskan kembali materi pelajaran kepada teman atau diri sendiri di depan cermin.',
        'Aktif berdiskusi dalam kelompok belajar, tanya-jawab, atau perdebatan argumen sains/sosial.',
        'Gunakan musik instrumental bergelombang alfa atau instrumental instrumental tanpa lirik saat menghafal.'
      ],
      environmentTips:
        'Suasana belajar yang tenang dari bising perkotaan, atau menggunakan earphone dengan musik konsentrasi berfrekuensi rendah.',
      examPrepTips:
        'Ulangi hafalan secara lisan berkali-kali sebelum tidur, gunakan mnemonik berirama/lagu untuk mengingat rumus matematika atau fakta sejarah.'
    };
  }

  return {
    title: 'Strategi Belajar Pembelajar Kinestetik',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    summary:
      'Siswa tipe Kinestetik menyerap pelajaran melalui keterlibatan fisik langsung, eksperimen laboratorium, aktivitas gerak, dan simulasi praktek.',
    coreTechniques: [
      'Lakukan eksperimen mandiri, peragaan alat, atau simulasi langsung materi sains & teknologi.',
      'Gunakan teknik Pomodoro (25 menit belajar intensif sambil mencoret-coret, 5 menit berdiri/peregangan tubuh).',
      'Belajar sambil berjalan perlahan di dalam kamar atau menggunakan benda manipulatif (puzzle, lego, alat peraga).',
      'Praktekkan langsung latihan soal interaktif, pembuatan proyek karya nyata, dan simulasi peran (role-playing).',
      'Tulis ulang catatan dengan mengetik di keyboard atau menggambar di papan tulis berdiri.'
    ],
    environmentTips:
      'Ruang belajar yang fleksibel memungkinkan gerakan fisik, menggunakan kursi ergonomis, atau papan tulis gantung untuk berdiri.',
    examPrepTips:
      'Asosiasikan rumus/fakta dengan gerakan tangan atau gestur khusus saat menghafal, perbanyak simulasi ujian (try-out) secara interaktif.'
  };
}

/**
 * Career recommendations repository mapped by RIASEC primary profile codes
 */
const CAREER_DATABASE: Record<string, RiasecCareerItem[]> = {
  R: [
    {
      id: 'r1',
      title: 'Tekniker Robotika & Otomasi Industri',
      hollandCodeMatch: 'R-I-E',
      matchScore: 95,
      description: 'Merancang, memelihara, dan mengoperasikan sistem mesin mekanik dan perangkat otomatisasi cerdas.',
      keySkills: ['Mekanika', 'Pemrograman PLC', 'Troubleshooting Hardware', 'Sains Fisika'],
      recommendedMajors: ['Teknik Mesin', 'Teknik Elektro', 'Mekatronika'],
      growthProspect: 'Sangat Tinggi (Industri 4.0)'
    },
    {
      id: 'r2',
      title: 'Arsitek Lanskap & Konstruksi Berkelanjutan',
      hollandCodeMatch: 'R-A-I',
      matchScore: 92,
      description: 'Menggabungkan keahlian fisik teknis dengan estetika desain lingkungan untuk konstruksi ramah lingkungan.',
      keySkills: ['AutoCAD/3D Modeling', 'Pemahaman Material', 'Geografi Teknik', 'Desain Spasial'],
      recommendedMajors: ['Arsitektur', 'Teknik Sipil', 'Perencanaan Wilayah'],
      growthProspect: 'Tinggi (Pembangunan Berkelanjutan)'
    },
    {
      id: 'r3',
      title: 'Spesialis JaringanKomputer & Hardware',
      hollandCodeMatch: 'R-C-I',
      matchScore: 88,
      description: 'Menginstalasi, merawat infrastructure server, router, dan perangkat keras teknologi informasi.',
      keySkills: ['Jaringan Cisco/Mikrotik', 'Keamanan Siber Basis Data', 'Perakitan Hardware'],
      recommendedMajors: ['Sistem Komputer', 'Teknik Informatika', 'Teknologi Informasi'],
      growthProspect: 'Sangat Tinggi'
    }
  ],
  I: [
    {
      id: 'i1',
      title: 'Data Scientist & AI Machine Learning Specialist',
      hollandCodeMatch: 'I-R-C',
      matchScore: 96,
      description: 'Menganalisis himpunan data kompleks menggunakan statistik cerdas untuk prediksi tren dan kecerdasan buatan.',
      keySkills: ['Python/R Programming', 'Statistika Lanjut', 'Pemodelan Algoritma', 'Machine Learning'],
      recommendedMajors: ['Sains Data', 'Matematika/Statistika', 'Teknik Informatika'],
      growthProspect: 'Eksponensial'
    },
    {
      id: 'i2',
      title: 'Peneliti Bioteknologi & Biomedis',
      hollandCodeMatch: 'I-S-R',
      matchScore: 93,
      description: 'Melakukan riset ilmiah laboratorium di bidang rekayasa genetika, obat-obatan, dan mikrobiologi kesehatan.',
      keySkills: ['Metodologi Penelitian', 'Analisis DNA/Sel', 'Kimia Organik', 'Bioinformatika'],
      recommendedMajors: ['Bioteknologi', 'Farmasi', 'Biologi', 'Kedokteran'],
      growthProspect: 'Sangat Tinggi'
    },
    {
      id: 'i3',
      title: 'Analis Keuangan & Kuantitatif (Quant Analyst)',
      hollandCodeMatch: 'I-C-E',
      matchScore: 89,
      description: 'Membuat model matematis untuk menilai risiko pasar investasi, portofolio saham, dan strategi ekonomi.',
      keySkills: ['Matematika Keuangan', 'Ekonometrika', 'Analisis Data', 'Manajemen Risiko'],
      recommendedMajors: ['Aktuaria', 'Ekonomi Pembangunan', 'Statistika Keuangan'],
      growthProspect: 'Tinggi'
    }
  ],
  A: [
    {
      id: 'a1',
      title: 'Desainer Komunikasi Visual (UI/UX Designer)',
      hollandCodeMatch: 'A-I-E',
      matchScore: 96,
      description: 'Merancang antarmuka produk digital, konsep visual brand, dan pengalaman pengguna aplikasi modern.',
      keySkills: ['Figma/Adobe Creative', 'Wireframing', 'Typography', 'Riset Pengguna (UX)'],
      recommendedMajors: ['DKV (Desain Komunikasi Visual)', 'Desain Produk', 'Informatika Kreatif'],
      growthProspect: 'Sangat Tinggi'
    },
    {
      id: 'a2',
      title: 'Kreator Konten Digital & Multimedia Producer',
      hollandCodeMatch: 'A-E-S',
      matchScore: 91,
      description: 'Memproduksi narasi media kreatif, videografi, audio podcast, dan strategi kampanye multimedia.',
      keySkills: ['Video Editing', 'Storytelling', 'Copywriting', 'Pengarahan Seni'],
      recommendedMajors: ['Ilmu Komunikasi', 'Broadcasting/Penyiaran', 'Seni Peran/Film'],
      growthProspect: 'Tinggi'
    },
    {
      id: 'a3',
      title: 'Arsitek & Desainer Interior Komersial',
      hollandCodeMatch: 'A-R-I',
      matchScore: 88,
      description: 'Merancang tata ruang arsitektural yang estetis, fungsional, dan berkarakter unik.',
      keySkills: ['3D Rendering (Blender/Sketchup)', 'Pencahayaan', 'Pemilihan Material', 'Konsep Desain'],
      recommendedMajors: ['Desain Interior', 'Arsitektur', 'Seni Rupa'],
      growthProspect: 'Stabil & Tinggi'
    }
  ],
  S: [
    {
      id: 's1',
      title: 'Psikolog Pendidikan & Konselor Karir',
      hollandCodeMatch: 'S-I-A',
      matchScore: 95,
      description: 'Membimbing perkembangan emosional, minat bakat, dan kesehatan mental peserta didik serta masyarakat.',
      keySkills: ['Empati & Active Listening', 'Asesmen Psikologi', 'Teknik Konseling', 'Komunikasi Interpersonal'],
      recommendedMajors: ['Psikologi', 'Bimbingan dan Konseling (BK)', 'Pendidikan Khusus'],
      growthProspect: 'Sangat Tinggi'
    },
    {
      id: 's2',
      title: 'Dokter Umum / Spesialis Kesehatan Masyarakat',
      hollandCodeMatch: 'S-I-R',
      matchScore: 94,
      description: 'Memberikan pelayanan medis, diagnostik penyakit, serta promosi hidup sehat kepada masyarakat.',
      keySkills: ['Diagnostik Medis', 'Farmakologi Dasar', 'Pencegahan Komunitas', 'Etika Medis'],
      recommendedMajors: ['Kedokteran', 'Kesehatan Masyarakat', 'Keperawatan'],
      growthProspect: 'Sangat Tinggi (Abadi)'
    },
    {
      id: 's3',
      title: 'Pendidik / Dosen & Pengembang Kurikulum EdTech',
      hollandCodeMatch: 'S-A-E',
      matchScore: 90,
      description: 'Merancang strategi pembelajaran inovatif, mengajar modul pelajaran, dan menginspirasi generasi muda.',
      keySkills: ['Pedagogi', 'Public Speaking', 'Desain Pembelajaran Digital', 'Penyusunan Modul'],
      recommendedMajors: ['Pendidikan Bahasa/Sains', 'Teknologi Pendidikan', 'Manajemen Pendidikan'],
      growthProspect: 'Tinggi'
    }
  ],
  E: [
    {
      id: 'e1',
      title: 'Wirausahawan Digital & CEO Startup Teknologi',
      hollandCodeMatch: 'E-S-I',
      matchScore: 96,
      description: 'Membangun ekosistem bisnis baru, memimpin tim, mengambil keputusan strategis, dan komersialisasi produk.',
      keySkills: ['Kepemimpinan (Leadership)', 'Negosiasi Bisnis', 'Strategi Pemasaran', 'Analisis Pasar'],
      recommendedMajors: ['Manajemen Bisnis', 'Kewirausahaan', 'Administrasi Bisnis'],
      growthProspect: 'Sangat Tinggi'
    },
    {
      id: 'e2',
      title: 'Digital Marketing Strategist & Brand Manager',
      hollandCodeMatch: 'E-A-S',
      matchScore: 92,
      description: 'Merancang kampanye pemasaran digital, pertumbuhan brand, analitik media sosial, dan konversi penjualan.',
      keySkills: ['SEO/SEM', 'Copywriting Persuasif', 'Google Analytics', 'Growth Hacking'],
      recommendedMajors: ['Pemasaran Digital', 'Ilmu Komunikasi', 'Manajemen'],
      growthProspect: 'Sangat Tinggi'
    },
    {
      id: 'e3',
      title: 'Pengacara / Konsultan Hukum Bisnis & Publik',
      hollandCodeMatch: 'E-I-C',
      matchScore: 89,
      description: 'Mewakili klien dalam negosiasi hukum, menyusun kontrak bisnis, dan advokasi kebijakan publik.',
      keySkills: ['Retorika & Argumentasi Hukum', 'Drafting Kontrak', 'Legal Analysis', 'Negosiasi'],
      recommendedMajors: ['Ilmu Hukum', 'Hukum Bisnis Internasional'],
      growthProspect: 'Tinggi'
    }
  ],
  C: [
    {
      id: 'c1',
      title: 'Akuntan Publik & Konsultan Perpajakan',
      hollandCodeMatch: 'C-E-I',
      matchScore: 95,
      description: 'Mengelola laporan keuangan terstandar, melakukan audit independen, dan merencanakan efisiensi pajak.',
      keySkills: ['Standar Akuntansi (PSAK)', 'Perpajakan Digital', 'Audit Keuangan', 'Ketelitian Detail'],
      recommendedMajors: ['Akuntansi', 'Perpajakan', 'Manajemen Keuangan'],
      growthProspect: 'Tinggi & Stabil'
    },
    {
      id: 'c2',
      title: 'Cybersecurity Compliance Analyst & Auditor Sistem',
      hollandCodeMatch: 'C-I-R',
      matchScore: 93,
      description: 'Mengaudit kepatuhan keamanan informasi, memverifikasi regulasi privasi data, dan manajemen risiko IT.',
      keySkills: ['ISO 27001 Compliance', 'Security Audit', 'Manajemen Risiko IT', 'Regulasi Data'],
      recommendedMajors: ['Keamanan Siber', 'Sistem Informasi', 'Teknik Informatika'],
      growthProspect: 'Sangat Tinggi'
    },
    {
      id: 'c3',
      title: 'Spesialis Logistik & Supply Chain Coordinator',
      hollandCodeMatch: 'C-R-E',
      matchScore: 90,
      description: 'Mengordinasikan rantai pasok barang, persediaan gudang, efisiensi rute pengiriman, dan manajemen operasional.',
      keySkills: ['Software ERP (SAP)', 'Inventory Control', 'Manajemen Rantai Pasok', 'Perencanaan Rute'],
      recommendedMajors: ['Manajemen Logistik', 'Teknik Industri', 'Manajemen Operasional'],
      growthProspect: 'Tinggi'
    }
  ]
};

/**
 * Returns top 3 to 5 career recommendations derived from RIASEC scores
 */
export function getRiasecCareerRecommendations(riasec: RIASECScore): RiasecCareerItem[] {
  const scoresArray = [
    { code: 'R', name: 'Realistis', score: riasec.realistis },
    { code: 'I', name: 'Investigatif', score: riasec.investigatif },
    { code: 'A', name: 'Artistik', score: riasec.artistik },
    { code: 'S', name: 'Sosial', score: riasec.sosial },
    { code: 'E', name: 'Enterprising', score: riasec.enterprising },
    { code: 'C', name: 'Konvensional', score: riasec.konvensional }
  ];

  // Sort descending by score
  scoresArray.sort((a, b) => b.score - a.score);

  const top1 = scoresArray[0].code;
  const top2 = scoresArray[1].code;
  const top3 = scoresArray[2].code;

  const result: RiasecCareerItem[] = [];

  // Pick 2 from top 1 category
  if (CAREER_DATABASE[top1]) {
    result.push(...CAREER_DATABASE[top1].slice(0, 2));
  }

  // Pick 1-2 from top 2 category
  if (CAREER_DATABASE[top2]) {
    result.push(...CAREER_DATABASE[top2].slice(0, 2));
  }

  // Pick 1 from top 3 category
  if (CAREER_DATABASE[top3] && result.length < 5) {
    result.push(CAREER_DATABASE[top3][0]);
  }

  // Ensure unique IDs
  const uniqueMap = new Map<string, RiasecCareerItem>();
  result.forEach((item) => {
    if (!uniqueMap.has(item.id)) {
      uniqueMap.set(item.id, item);
    }
  });

  return Array.from(uniqueMap.values()).slice(0, 5);
}
