import { AssessmentRecord } from '../types';

export const INITIAL_SAMPLE_RECORDS: AssessmentRecord[] = [
  {
    id: 'sample-001',
    student: {
      nama: 'Ahmad Rizky Pratama',
      nisn: '0051239871',
      kelas: 'X-Merdeka 1',
      sekolah: 'GenZi Academy - SMA Partner',
      nilaiUnggulan: ['Matematika', 'Informatika', 'Fisika'],
      nilaiRapor: [
        { subject: 'Matematika', sem1: 92, sem2: null, sem3: null, sem4: null, sem5: null, rataRata: 92 },
        { subject: 'Informatika', sem1: 95, sem2: null, sem3: null, sem4: null, sem5: null, rataRata: 95 },
        { subject: 'Fisika', sem1: 88, sem2: null, sem3: null, sem4: null, sem5: null, rataRata: 88 },
        { subject: 'Bahasa Inggris', sem1: 85, sem2: null, sem3: null, sem4: null, sem5: null, rataRata: 85 },
        { subject: 'Kimia', sem1: 84, sem2: null, sem3: null, sem4: null, sem5: null, rataRata: 84 },
      ],
      harapanOrangTua: 'Menjadi Software Engineer / Data Scientist profesional di perusahaan teknologi.',
      citaCitaSiswa: 'Ingin mendirikan startup AI dan kuliah di Teknik Informatika UI / ITB.',
      catatanGuruBK: 'Siswa sangat aktif dalam pemecahan masalah logika dan koding mandiri.',
      tanggalAsesmen: '2026-07-20',
    },
    gayaBelajar: {
      visual: 50,
      auditori: 25,
      kinestetik: 25,
      dominant: 'Visual',
    },
    kecerdasan: {
      linguistik: 70,
      logisMatematika: 95,
      spasial: 85,
      musikal: 50,
      kinestetik: 60,
      interpersonal: 65,
      intrapersonal: 80,
      naturalis: 40,
      topIntelligences: ['Logis-Matematika', 'Spasial (Visual-Ruang)', 'Intrapersonal'],
    },
    riasec: {
      realistis: 70,
      investigatif: 90,
      artistik: 65,
      sosial: 40,
      enterprising: 75,
      konvensional: 60,
      hollandCode: 'IER',
    },
    recommendations: {
      gayaBelajarStrategy:
        'Gunakan peta konsep (mind mapping), diagram arsitektur, catatan berwarna, infographic, serta video tutorial visual. Sangat baik dalam memahami diagram sistem.',
      faseFElectives: [
        'Matematika Tingkat Lanjut',
        'Informatika',
        'Fisika',
        'Bahasa Inggris Lanjut',
      ],
      extracurriculars: ['Robotik & Coding', 'KIR (Karya Ilmiah Remaja)', 'Olimpiade Sains (OSN)'],
      universityMajors: [
        'Teknik Informatika / Ilmu Komputer',
        'Data Science & Artificial Intelligence',
        'Sistem Informasi',
        'Teknik Elektro',
      ],
      careerPaths: [
        'AI / Machine Learning Engineer',
        'Software Developer / Architect',
        'Data Scientist & Research Analyst',
        'Tech Startup Founder',
      ],
      summaryNote:
        'Ahmad Rizky Pratama memiliki gaya belajar Visual dominan, kecerdasan Logis-Matematika tinggi (95%), serta kode Holland IER (Investigatif-Enterprising-Realistis). Rekapitulasi Rapor Semester 1 terdata dengan nilai unggulan Informatika (95) & Matematika (92).',
      analisisRaporNote: 'Analisis Rapor Aktif: Berjalan berdasarkan 1 Semester terdata. Mapel dominan: Informatika (95), Matematika (92).',
      saranSiswa: [
        'Pertahankan performa tinggi pada mapel Informatika & Matematika di semester berikutnya.',
        'Mulai membangun portofolio proyek koding atau sertifikasi dasar pemrograman.',
        'Mengikuti kegiatan olimpiade komputer atau robotik di tingkat sekolah/nasional.'
      ],
      saranOrangTua: [
        'Mendukung fasilitas belajar laptop/komputer untuk praktik koding mandiri.',
        'Mendampingi siswa dalam memilih kompetisi sains dan teknologi yang kredibel.',
        'Memantau konsistensi grafik nilai rapor semester secara berkala.'
      ],
      saranGuruBK: [
        'Merekomendasikan rumpun mapel pilihan Fase F: Matematika Tingkat Lanjut, Informatika, & Fisika.',
        'Mengarahkan siswa ke kegiatan Karya Ilmiah Remaja (KIR) atau klub Robotik.',
        'Memberikan konsultasi awal persiapan jalur SNBP/SNBT ke Teknik Informatika UI/ITB.'
      ],
      rencanaAksiKarir: [
        'Fase 1 (Kelas X/XI): Pemantapan nilai rapor semester dan fokus pada mapel eksak.',
        'Fase 2 (Kelas XI/XII): Pembuatan portofolio proyek aplikasi/AI dan riset KIR.',
        'Fase 3 (Kelas XII): Pendaftaran PTN target (UI/ITB) jalur SNBP/SNBT.'
      ]
    },
    createdAt: '2026-07-20T08:30:00.000Z',
    updatedAt: '2026-07-20T08:30:00.000Z',
  },
  {
    id: 'sample-002',
    student: {
      nama: 'Siti Nurhaliza',
      nisn: '0069871234',
      kelas: 'X-Merdeka 3',
      sekolah: 'SMA Negeri 1 Jakarta',
      nilaiUnggulan: ['Bahasa Indonesia', 'Sosiologi', 'Bahasa Inggris'],
      harapanOrangTua: 'Menjadi diplomat atau ahli komunikasi hubungan internasional.',
      citaCitaSiswa: 'Ingin kuliah Psikologi atau Hubungan Internasional dan aktif di PBB.',
      catatanGuruBK: 'Memiliki kemampuan komunikasi interpersonal unggul dan jiwa empati tinggi.',
      tanggalAsesmen: '2026-07-21',
    },
    gayaBelajar: {
      visual: 25,
      auditori: 55,
      kinestetik: 20,
      dominant: 'Auditori',
    },
    kecerdasan: {
      linguistik: 90,
      logisMatematika: 60,
      spasial: 55,
      musikal: 65,
      kinestetik: 50,
      interpersonal: 95,
      intrapersonal: 85,
      naturalis: 60,
      topIntelligences: ['Interpersonal (Sosial)', 'Linguistik (Bahasa)', 'Intrapersonal'],
    },
    riasec: {
      realistis: 30,
      investigatif: 65,
      artistik: 75,
      sosial: 95,
      enterprising: 85,
      konvensional: 50,
      hollandCode: 'SAE',
    },
    recommendations: {
      gayaBelajarStrategy:
        'Manfaatkan diskusi kelompok, rekaman podcast pembelajaran, membaca nyaring, serta presentasi lisan. Sangat baik belajar lewat komunikasi verbal.',
      faseFElectives: [
        'Sosiologi',
        'Bahasa Inggris Lanjut',
        'Ekonomi',
        'Bahasa Indonesia Lanjut',
      ],
      extracurriculars: ['English Debate Club', 'OSIS / MPK', 'PMR (Palang Merah Remaja)'],
      universityMajors: [
        'Psikologi',
        'Hubungan Internasional',
        'Ilmu Komunikasi & Public Relations',
        'Hukum',
      ],
      careerPaths: [
        'Psikolog / Konselor Karir',
        'Diplomat / Pengamat Hubungan Internasional',
        'Public Relations Manager',
        'Human Resource Director',
      ],
      summaryNote:
        'Siti Nurhaliza memiliki profil Auditori kuat dengan kecerdasan Interpersonal & Linguistik sangat tinggi (90-95%), serta kode Holland SAE (Sosial-Artistik-Enterprising). Sangat tepat mengambil rumpun Sosial Humaniora Fase F.',
    },
    createdAt: '2026-07-21T09:15:00.000Z',
    updatedAt: '2026-07-21T09:15:00.000Z',
  },
];
