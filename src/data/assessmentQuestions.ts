import { QuizQuestion } from '../types';

export const GAYA_BELAJAR_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: 'gayaBelajar',
    subcategory: 'Gaya Belajar VAK',
    question: 'Saat mempelajari materi pelajaran baru di kelas, kamu lebih mudah paham ketika:',
    options: [
      { label: 'Melihat grafik, bagan, diagram, slide presentasi, atau membaca catatan berwarna.', type: 'visual', points: 20 },
      { label: 'Mendengarkan penjelasan ceramah guru, penjelasan lisan, atau diskusi kelompok.', type: 'auditori', points: 20 },
      { label: 'Melakukan praktikum, peragaan pergerakan, atau membuat karya secara langsung.', type: 'kinestetik', points: 20 },
    ],
  },
  {
    id: 2,
    category: 'gayaBelajar',
    subcategory: 'Gaya Belajar VAK',
    question: 'Ketika mengingat ingatan tentang suatu tempat atau peristiwa, hal pertama yang muncul di pikiranmu:',
    options: [
      { label: 'Pemandangan visual, warna, foto, dan tata letak objek di tempat tersebut.', type: 'visual', points: 20 },
      { label: 'Suara, percakapan, musik, nada ucapan, atau suasana bising/tenang di sana.', type: 'auditori', points: 20 },
      { label: 'Pengalaman aktivitas fisik, sensasi gerakan, atau apa yang kamu kerjakan di sana.', type: 'kinestetik', points: 20 },
    ],
  },
  {
    id: 3,
    category: 'gayaBelajar',
    subcategory: 'Gaya Belajar VAK',
    question: 'Saat menghadapi ujian atau tes hafalan, metode belajar paling efektif untukmu adalah:',
    options: [
      { label: 'Menulis ulang rangkuman materi, peta konsep (mindmap), atau stabilo warna-warni.', type: 'visual', points: 20 },
      { label: 'Membaca materi dengan bersuara nyaring atau saling bertanya jawab dengan teman.', type: 'auditori', points: 20 },
      { label: 'Belajar sambil berjalan-jalan di kamar, menyentuh peraga, atau memperagakannya.', type: 'kinestetik', points: 20 },
    ],
  },
  {
    id: 4,
    category: 'gayaBelajar',
    subcategory: 'Gaya Belajar VAK',
    question: 'Hobi atau kegiatan waktu luang yang paling kamu nikmati adalah:',
    options: [
      { label: 'Membaca buku/komik, menggambar/mendesain, menonton video tutorial, fotografi.', type: 'visual', points: 20 },
      { label: 'Mendengarkan musik/podcast, ngobrol seru dengan teman, atau bermain alat musik.', type: 'auditori', points: 20 },
      { label: 'Berolahraga, menari, merakit barang/LEGO, eksperimen sains, aktivitas fisik.', type: 'kinestetik', points: 20 },
    ],
  },
  {
    id: 5,
    category: 'gayaBelajar',
    subcategory: 'Gaya Belajar VAK',
    question: 'Saat mencari petunjuk atau arah ke lokasi baru, kamu lebih menyukai:',
    options: [
      { label: 'Melihat peta digital / Peta lokasi bergambar dengan rincian visual.', type: 'visual', points: 20 },
      { label: 'Mendengarkan instruksi navigator suara atau bertanya arah pada orang lain.', type: 'auditori', points: 20 },
      { label: 'Langsung mencoba jalan sendiri sambil mengingat tengat perjalanan secara fisik.', type: 'kinestetik', points: 20 },
    ],
  },
  {
    id: 6,
    category: 'gayaBelajar',
    subcategory: 'Gaya Belajar VAK',
    question: 'Ketika kamu merasa konsentrasimu terganggu saat belajar, biasanya penyebab utamanya adalah:',
    options: [
      { label: 'Ruangan yang berantakan, pencahayaan buruk, atau objek lalu-lalang di sekitarmu.', type: 'visual', points: 20 },
      { label: 'Suara gaduh, bisikan, keributan, atau suara televisi di luar kamar.', type: 'auditori', points: 20 },
      { label: 'Harus duduk diam terlalu lama tanpa diberi kesempatan bergerak atau peregangan.', type: 'kinestetik', points: 20 },
    ],
  },
];

export const MULTIPLE_INTELLIGENCES_QUESTIONS: QuizQuestion[] = [
  // Linguistik
  {
    id: 101,
    category: 'kecerdasan',
    subcategory: 'linguistik',
    question: 'Saya suka membaca buku, menulis jurnal/puisi, atau mudah mengingat kata-kata baru.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'linguistik', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'linguistik', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'linguistik', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'linguistik', points: 5 },
    ],
  },
  {
    id: 102,
    category: 'kecerdasan',
    subcategory: 'linguistik',
    question: 'Saya menikmati kegiatan debat, pidato, bercerita, atau permainan kata seperti TTS/Scrabble.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'linguistik', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'linguistik', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'linguistik', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'linguistik', points: 5 },
    ],
  },

  // Logis-Matematika
  {
    id: 103,
    category: 'kecerdasan',
    subcategory: 'logisMatematika',
    question: 'Saya cepat memahami soal hitungan angka, pola angka, serta catur atau teka-teki logika.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'logisMatematika', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'logisMatematika', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'logisMatematika', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'logisMatematika', points: 5 },
    ],
  },
  {
    id: 104,
    category: 'kecerdasan',
    subcategory: 'logisMatematika',
    question: 'Saya senang menganalisis sebab-akibat suatu masalah, eksperimen sains, dan berpikir sistematis.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'logisMatematika', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'logisMatematika', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'logisMatematika', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'logisMatematika', points: 5 },
    ],
  },

  // Spasial (Visual-Ruang)
  {
    id: 105,
    category: 'kecerdasan',
    subcategory: 'spasial',
    question: 'Saya mudah membayangkan objek 3D, membaca peta, serta menyukai seni rupa, foto, atau DKV.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'spasial', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'spasial', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'spasial', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'spasial', points: 5 },
    ],
  },
  {
    id: 106,
    category: 'kecerdasan',
    subcategory: 'spasial',
    question: 'Saya suka menggambar, mencoret-coret desain sketsa, atau menata tata letak ruangan dengan rapi.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'spasial', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'spasial', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'spasial', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'spasial', points: 5 },
    ],
  },

  // Musikal
  {
    id: 107,
    category: 'kecerdasan',
    subcategory: 'musikal',
    question: 'Saya peka terhadap irama nada, lagu, dan mudah bernyanyi atau memainkan alat musik.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'musikal', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'musikal', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'musikal', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'musikal', points: 5 },
    ],
  },
  {
    id: 108,
    category: 'kecerdasan',
    subcategory: 'musikal',
    question: 'Saya sering mengetukkan jari mengikuti irama atau membedakan instrumen dalam musik.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'musikal', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'musikal', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'musikal', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'musikal', points: 5 },
    ],
  },

  // Kinestetik
  {
    id: 109,
    category: 'kecerdasan',
    subcategory: 'kinestetik',
    question: 'Saya memiliki koordinasi tubuh yang baik, menyukai olahraga, tari, atau gerakan atletik.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'kinestetik', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'kinestetik', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'kinestetik', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'kinestetik', points: 5 },
    ],
  },
  {
    id: 110,
    category: 'kecerdasan',
    subcategory: 'kinestetik',
    question: 'Saya cekatan membuat kerajinan tangan, membongkar-pasang barang, atau berakting di panggung.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'kinestetik', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'kinestetik', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'kinestetik', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'kinestetik', points: 5 },
    ],
  },

  // Interpersonal
  {
    id: 111,
    category: 'kecerdasan',
    subcategory: 'interpersonal',
    question: 'Saya mudah berteman, empati terhadap perasaan orang lain, dan menyukai kegiatan organisasi.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'interpersonal', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'interpersonal', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'interpersonal', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'interpersonal', points: 5 },
    ],
  },
  {
    id: 112,
    category: 'kecerdasan',
    subcategory: 'interpersonal',
    question: 'Teman-teman sering menjadikan saya tempat mencurahkan masalah atau meminta nasihat.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'interpersonal', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'interpersonal', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'interpersonal', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'interpersonal', points: 5 },
    ],
  },

  // Intrapersonal
  {
    id: 113,
    category: 'kecerdasan',
    subcategory: 'intrapersonal',
    question: 'Saya memahami kelebihan & kelemahan diri dengan baik serta suka merencanakan target hidup.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'intrapersonal', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'intrapersonal', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'intrapersonal', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'intrapersonal', points: 5 },
    ],
  },
  {
    id: 114,
    category: 'kecerdasan',
    subcategory: 'intrapersonal',
    question: 'Saya mandiri, menikmati momen kontemplasi diri, dan tidak tergantung pada penilaian orang.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'intrapersonal', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'intrapersonal', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'intrapersonal', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'intrapersonal', points: 5 },
    ],
  },

  // Naturalis
  {
    id: 115,
    category: 'kecerdasan',
    subcategory: 'naturalis',
    question: 'Saya menyukai alam bebas, tumbuhan, hewan peliharaan, serta isu pelestarian lingkungan.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'naturalis', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'naturalis', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'naturalis', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'naturalis', points: 5 },
    ],
  },
  {
    id: 116,
    category: 'kecerdasan',
    subcategory: 'naturalis',
    question: 'Saya tertarik mempelajari biologi alam, berkemah, atau mengklasifikasikan spesies flora/fauna.',
    options: [
      { label: 'Sangat Sesuai (Sering Sekali)', type: 'naturalis', points: 50 },
      { label: 'Sesuai (Cukup Sering)', type: 'naturalis', points: 35 },
      { label: 'Kurang Sesuai (Kadang-kadang)', type: 'naturalis', points: 20 },
      { label: 'Tidak Sesuai (Jarang / Tidak Pernah)', type: 'naturalis', points: 5 },
    ],
  },
];

export const RIASEC_QUESTIONS: QuizQuestion[] = [
  // Realistis (R)
  {
    id: 201,
    category: 'riasec',
    subcategory: 'realistis',
    question: 'Saya tertarik menggunakan mesin, peralatan teknik, merakit komputer, atau bekerja di lapangan.',
    options: [
      { label: 'Sangat Berminat', type: 'realistis', points: 33 },
      { label: 'Berminat', type: 'realistis', points: 25 },
      { label: 'Cukup Berminat', type: 'realistis', points: 15 },
      { label: 'Kurang Berminat', type: 'realistis', points: 5 },
    ],
  },
  {
    id: 202,
    category: 'riasec',
    subcategory: 'realistis',
    question: 'Saya lebih menyukai pekerjaan dengan hasil fisik yang nyata (seperti bangunan, alat, kendaraan).',
    options: [
      { label: 'Sangat Berminat', type: 'realistis', points: 33 },
      { label: 'Berminat', type: 'realistis', points: 25 },
      { label: 'Cukup Berminat', type: 'realistis', points: 15 },
      { label: 'Kurang Berminat', type: 'realistis', points: 5 },
    ],
  },
  {
    id: 203,
    category: 'riasec',
    subcategory: 'realistis',
    question: 'Saya menikmati olahraga outdoor, praktikum mekanika, atau pertukangan kayu/logam.',
    options: [
      { label: 'Sangat Berminat', type: 'realistis', points: 34 },
      { label: 'Berminat', type: 'realistis', points: 25 },
      { label: 'Cukup Berminat', type: 'realistis', points: 15 },
      { label: 'Kurang Berminat', type: 'realistis', points: 5 },
    ],
  },

  // Investigatif (I)
  {
    id: 204,
    category: 'riasec',
    subcategory: 'investigatif',
    question: 'Saya senang menganalisis data, penelitian laboratorium, serta mencari jawaban atas teori kompleks.',
    options: [
      { label: 'Sangat Berminat', type: 'investigatif', points: 33 },
      { label: 'Berminat', type: 'investigatif', points: 25 },
      { label: 'Cukup Berminat', type: 'investigatif', points: 15 },
      { label: 'Kurang Berminat', type: 'investigatif', points: 5 },
    ],
  },
  {
    id: 205,
    category: 'riasec',
    subcategory: 'investigatif',
    question: 'Saya membaca artikel sains, jurnal kedokteran, teknologi AI, atau memecahkan misteri ilmiah.',
    options: [
      { label: 'Sangat Berminat', type: 'investigatif', points: 33 },
      { label: 'Berminat', type: 'investigatif', points: 25 },
      { label: 'Cukup Berminat', type: 'investigatif', points: 15 },
      { label: 'Kurang Berminat', type: 'investigatif', points: 5 },
    ],
  },
  {
    id: 206,
    category: 'riasec',
    subcategory: 'investigatif',
    question: 'Saya suka memecahkan persamaan rumus matematika atau koding algoritma yang membutuhkan logika tinggi.',
    options: [
      { label: 'Sangat Berminat', type: 'investigatif', points: 34 },
      { label: 'Berminat', type: 'investigatif', points: 25 },
      { label: 'Cukup Berminat', type: 'investigatif', points: 15 },
      { label: 'Kurang Berminat', type: 'investigatif', points: 5 },
    ],
  },

  // Artistik (A)
  {
    id: 207,
    category: 'riasec',
    subcategory: 'artistik',
    question: 'Saya suka mengekspresikan diri lewat lukisan, desain grafis, menulis cerita, musik, atau teater.',
    options: [
      { label: 'Sangat Berminat', type: 'artistik', points: 33 },
      { label: 'Berminat', type: 'artistik', points: 25 },
      { label: 'Cukup Berminat', type: 'artistik', points: 15 },
      { label: 'Kurang Berminat', type: 'artistik', points: 5 },
    ],
  },
  {
    id: 208,
    category: 'riasec',
    subcategory: 'artistik',
    question: 'Saya tidak menyukai aturan kaku dan lebih memilih pekerjaan yang memberikan kebebasan kreatif.',
    options: [
      { label: 'Sangat Berminat', type: 'artistik', points: 33 },
      { label: 'Berminat', type: 'artistik', points: 25 },
      { label: 'Cukup Berminat', type: 'artistik', points: 15 },
      { label: 'Kurang Berminat', type: 'artistik', points: 5 },
    ],
  },
  {
    id: 209,
    category: 'riasec',
    subcategory: 'artistik',
    question: 'Saya menyukai keindahan seni visual, estetika busana, videografi, atau memproduksi konten kreatif.',
    options: [
      { label: 'Sangat Berminat', type: 'artistik', points: 34 },
      { label: 'Berminat', type: 'artistik', points: 25 },
      { label: 'Cukup Berminat', type: 'artistik', points: 15 },
      { label: 'Kurang Berminat', type: 'artistik', points: 5 },
    ],
  },

  // Sosial (S)
  {
    id: 210,
    category: 'riasec',
    subcategory: 'sosial',
    question: 'Saya senang membantu orang lain, menjadi sukarelawan, atau membimbing orang yang sedang kesulitan.',
    options: [
      { label: 'Sangat Berminat', type: 'sosial', points: 33 },
      { label: 'Berminat', type: 'sosial', points: 25 },
      { label: 'Cukup Berminat', type: 'sosial', points: 15 },
      { label: 'Kurang Berminat', type: 'sosial', points: 5 },
    ],
  },
  {
    id: 211,
    category: 'riasec',
    subcategory: 'sosial',
    question: 'Saya tertarik pada bidang konseling psikologi, mengajar di sekolah, atau pelayanan kesehatan sosial.',
    options: [
      { label: 'Sangat Berminat', type: 'sosial', points: 33 },
      { label: 'Berminat', type: 'sosial', points: 25 },
      { label: 'Cukup Berminat', type: 'sosial', points: 15 },
      { label: 'Kurang Berminat', type: 'sosial', points: 5 },
    ],
  },
  {
    id: 212,
    category: 'riasec',
    subcategory: 'sosial',
    question: 'Saya lebih menikmati kerja tim yang saling mendukung dibandingkan bekerja sendirian di depan layar.',
    options: [
      { label: 'Sangat Berminat', type: 'sosial', points: 34 },
      { label: 'Berminat', type: 'sosial', points: 25 },
      { label: 'Cukup Berminat', type: 'sosial', points: 15 },
      { label: 'Kurang Berminat', type: 'sosial', points: 5 },
    ],
  },

  // Enterprising (E)
  {
    id: 213,
    category: 'riasec',
    subcategory: 'enterprising',
    question: 'Saya suka memimpin proyek, presentasi publik, meyakinkan orang lain, atau bercita-cita punya bisnis.',
    options: [
      { label: 'Sangat Berminat', type: 'enterprising', points: 33 },
      { label: 'Berminat', type: 'enterprising', points: 25 },
      { label: 'Cukup Berminat', type: 'enterprising', points: 15 },
      { label: 'Kurang Berminat', type: 'enterprising', points: 5 },
    ],
  },
  {
    id: 214,
    category: 'riasec',
    subcategory: 'enterprising',
    question: 'Saya senang bernegosiasi, pemasaran (marketing), manajemen tim, serta mengejar target kesuksesan.',
    options: [
      { label: 'Sangat Berminat', type: 'enterprising', points: 33 },
      { label: 'Berminat', type: 'enterprising', points: 25 },
      { label: 'Cukup Berminat', type: 'enterprising', points: 15 },
      { label: 'Kurang Berminat', type: 'enterprising', points: 5 },
    ],
  },
  {
    id: 215,
    category: 'riasec',
    subcategory: 'enterprising',
    question: 'Saya berani mengambil risiko terukur untuk mencapai kemajuan finansial atau posisi kepemimpinan.',
    options: [
      { label: 'Sangat Berminat', type: 'enterprising', points: 34 },
      { label: 'Berminat', type: 'enterprising', points: 25 },
      { label: 'Cukup Berminat', type: 'enterprising', points: 15 },
      { label: 'Kurang Berminat', type: 'enterprising', points: 5 },
    ],
  },

  // Konvensional (C)
  {
    id: 216,
    category: 'riasec',
    subcategory: 'konvensional',
    question: 'Saya menyukai kerapian, mengelola dokumen file, pembukuan keuangan, atau mencatat data terstruktur.',
    options: [
      { label: 'Sangat Berminat', type: 'konvensional', points: 33 },
      { label: 'Berminat', type: 'konvensional', points: 25 },
      { label: 'Cukup Berminat', type: 'konvensional', points: 15 },
      { label: 'Kurang Berminat', type: 'konvensional', points: 5 },
    ],
  },
  {
    id: 217,
    category: 'riasec',
    subcategory: 'konvensional',
    question: 'Saya teliti pada detail, mematuhi standar operasional, dan suka bekerja sesuai petunjuk yang jelas.',
    options: [
      { label: 'Sangat Berminat', type: 'konvensional', points: 33 },
      { label: 'Berminat', type: 'konvensional', points: 25 },
      { label: 'Cukup Berminat', type: 'konvensional', points: 15 },
      { label: 'Kurang Berminat', type: 'konvensional', points: 5 },
    ],
  },
  {
    id: 218,
    category: 'riasec',
    subcategory: 'konvensional',
    question: 'Saya nyaman bekerja dengan spreadsheet (Excel/Google Sheets), akuntansi, atau pengarsipan sistematis.',
    options: [
      { label: 'Sangat Berminat', type: 'konvensional', points: 34 },
      { label: 'Berminat', type: 'konvensional', points: 25 },
      { label: 'Cukup Berminat', type: 'konvensional', points: 15 },
      { label: 'Kurang Berminat', type: 'konvensional', points: 5 },
    ],
  },
];

export const RIASEC_DESCRIPTIONS = {
  R: {
    code: 'R',
    title: 'Realistis (Doers)',
    description: 'Menyukai pekerjaan praktis, penggunaan alat/mesin, aktivitas fisik, dan pemecahan masalah konkret.',
  },
  I: {
    code: 'I',
    title: 'Investigatif (Thinkers)',
    description: 'Menyukai analisis data, riset ilmiah, pemecahan masalah kompleks, dan berpikir logis-kritis.',
  },
  A: {
    code: 'A',
    title: 'Artistik (Creators)',
    description: 'Menyukai ekspresi seni, kreativitas, ide orisinal, desain, musik, dan kebebasan bereksplorasi.',
  },
  S: {
    code: 'S',
    title: 'Sosial (Helpers)',
    description: 'Menyukai membantu orang lain, mengajar, bimbingan, pelayanan masyarakat, dan kerja tim.',
  },
  E: {
    code: 'E',
    title: 'Enterprising (Persuaders)',
    description: 'Menyukai kepemimpinan, kewirausahaan, negosiasi, presentasi, dan mempengaruhi orang lain.',
  },
  C: {
    code: 'C',
    title: 'Konvensional (Organizers)',
    description: 'Menyukai keteraturan, pengelolaan data, pembukuan, kerapian, dan pengerjaan prosedur yang teliti.',
  },
};

export const MULTIPLE_INTELLIGENCES_INFO = [
  { key: 'linguistik', label: 'Linguistik (Bahasa)', desc: 'Keahlian mengolah kata, menulis, berbicara, & memahami bahasa.' },
  { key: 'logisMatematika', label: 'Logis-Matematika', desc: 'Kemampuan penalaran angka, pola logis, & pemecahan masalah matematis.' },
  { key: 'spasial', label: 'Spasial (Visual-Ruang)', desc: 'Kepekaan mengenali objek visual, menggambar, & memahami dimensi ruang.' },
  { key: 'musikal', label: 'Musikal', desc: 'Kepekaan terhadap nada, irama, pola nada, & apresiasi musik.' },
  { key: 'kinestetik', label: 'Kinestetik (Jasmani)', desc: 'Koordinasi tubuh, keterampilan tangan, olahraga, & ekspresi fisik.' },
  { key: 'interpersonal', label: 'Interpersonal (Sosial)', desc: 'Kemampuan memahami, berempati, & berkomunikasi dengan orang lain.' },
  { key: 'intrapersonal', label: 'Intrapersonal (Diri)', desc: 'Pemahaman mendalam tentang emosi, minat, & kekuatan diri sendiri.' },
  { key: 'naturalis', label: 'Naturalis (Alam)', desc: 'Kepekaan terhadap alam, lingkungan hidup, flora, fauna, & ekosistem.' },
];
