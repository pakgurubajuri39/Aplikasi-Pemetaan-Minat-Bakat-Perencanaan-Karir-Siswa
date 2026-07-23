import {
  GayaBelajarScore,
  MultipleIntelligencesScore,
  RIASECScore,
  RecommendationMatrix,
  StudentIdentity,
} from '../types';

export function calculateRecommendations(
  student: StudentIdentity,
  gayaBelajar: GayaBelajarScore,
  kecerdasan: MultipleIntelligencesScore,
  riasec: RIASECScore
): RecommendationMatrix {
  const electivesSet = new Set<string>();
  const eskulSet = new Set<string>();
  const majorsSet = new Set<string>();
  const careersSet = new Set<string>();

  // 0. Process Report Card Grades (Nilai Rapor) even if incomplete (e.g. only Semester 1)
  let filledSemestersCount = 0;
  let topReportSubjects: { subject: string; avg: number }[] = [];

  if (student.nilaiRapor && student.nilaiRapor.length > 0) {
    let maxSemFound = 0;
    student.nilaiRapor.forEach((nr) => {
      const sems = [nr.sem1, nr.sem2, nr.sem3, nr.sem4, nr.sem5];
      sems.forEach((val, idx) => {
        if (val !== null && val !== undefined && !isNaN(val)) {
          if (idx + 1 > maxSemFound) maxSemFound = idx + 1;
        }
      });
      if (nr.rataRata !== null && nr.rataRata !== undefined) {
        topReportSubjects.push({ subject: nr.subject, avg: nr.rataRata });
      }
    });
    filledSemestersCount = maxSemFound;
    topReportSubjects.sort((a, b) => b.avg - a.avg);
  }

  const analisisRaporNote = filledSemestersCount > 0
    ? `Analisis Rapor Aktif: Berjalan berdasarkan ${filledSemestersCount} Semester terdata. Mapel dominan akademik: ${topReportSubjects.slice(0, 3).map(s => `${s.subject} (${s.avg})`).join(', ')}.`
    : 'Analisis Tanpa Rapor: Evaluasi berjalan penuh berbasis Minat RIASEC, Kecerdasan Majemuk, Gaya Belajar & Pemetaan Mandiri Siswa.';

  // Automatically add top report subjects to electives set
  topReportSubjects.slice(0, 4).forEach((item) => {
    const sub = item.subject;
    if (sub.includes('Matematika')) electivesSet.add('Matematika Tingkat Lanjut');
    else if (sub.includes('Fisika')) electivesSet.add('Fisika');
    else if (sub.includes('Biologi')) electivesSet.add('Biologi');
    else if (sub.includes('Kimia')) electivesSet.add('Kimia');
    else if (sub.includes('Informatika')) electivesSet.add('Informatika');
    else if (sub.includes('Ekonomi')) electivesSet.add('Ekonomi');
    else if (sub.includes('Sosiologi')) electivesSet.add('Sosiologi');
    else if (sub.includes('Geografi')) electivesSet.add('Geografi');
    else if (sub.includes('Inggris')) electivesSet.add('Bahasa Inggris Lanjut');
  });

  // 1. Gaya Belajar Strategy
  let gayaBelajarStrategy = '';
  if (gayaBelajar.dominant === 'Visual') {
    gayaBelajarStrategy =
      'Gunakan peta konsep (mind mapping), catatan berwarna, diagram visual, infographic, serta video animasi edukatif. Disarankan duduk di barisan depan agar fokus melihat papan tulis.';
  } else if (gayaBelajar.dominant === 'Auditori') {
    gayaBelajarStrategy =
      'Manfaatkan diskusi kelompok, rekaman suara/podcast pembelajaran, membaca nyaring, serta sesi tanya-jawab verbal. Hindari suasana bising saat mengulang materi.';
  } else {
    gayaBelajarStrategy =
      'Gunakan metode peragaan (roleplay), eksperimen laboratorium, simulasi fisik, alat peraga tangan, serta jeda istirahat aktif (Pomodoro 25/5) saat belajar.';
  }

  // 2. Holland Code Top Scores
  const riasecScores = [
    { code: 'R', name: 'Realistis', score: riasec.realistis },
    { code: 'I', name: 'Investigatif', score: riasec.investigatif },
    { code: 'A', name: 'Artistik', score: riasec.artistik },
    { code: 'S', name: 'Sosial', score: riasec.sosial },
    { code: 'E', name: 'Enterprising', score: riasec.enterprising },
    { code: 'C', name: 'Konvensional', score: riasec.konvensional },
  ].sort((a, b) => b.score - a.score);

  const topRiasecCodes = riasecScores.slice(0, 3).map((r) => r.code);

  // 3. Process Top RIASEC Traits for Kurikulum Merdeka Fase F & Career
  topRiasecCodes.forEach((code) => {
    switch (code) {
      case 'R': // Realistis
        electivesSet.add('Fisika');
        electivesSet.add('Informatika');
        electivesSet.add('Matematika Tingkat Lanjut');
        eskulSet.add('Robotik & Coding');
        eskulSet.add('Pramuka');
        eskulSet.add('Olah Raga & Otomotif');
        majorsSet.add('Teknik Sipil');
        majorsSet.add('Teknik Mesin / Otomotif');
        majorsSet.add('Ilmu Komputer / Sistem Informasi');
        majorsSet.add('Arsitektur');
        careersSet.add('Software Engineer / Developer');
        careersSet.add('Arsitek & Perencana Struktur');
        careersSet.add('Insinyur Robotik / Otomasi');
        break;

      case 'I': // Investigatif
        electivesSet.add('Kimia');
        electivesSet.add('Biologi');
        electivesSet.add('Matematika Tingkat Lanjut');
        electivesSet.add('Informatika');
        eskulSet.add('KIR (Karya Ilmiah Remaja)');
        eskulSet.add('English Debate Club');
        eskulSet.add('Olimpiade Sains (OSN)');
        majorsSet.add('Kedokteran / Farmasi');
        majorsSet.add('Bioteknologi');
        majorsSet.add('Data Science & Kecerdasan Buatan');
        majorsSet.add('Aktuarisa / Statistika');
        careersSet.add('Dokter / Tenaga Medis Spesialis');
        careersSet.add('Data Scientist / AI Specialist');
        careersSet.add('Peneliti Ilmiah / Research Analyst');
        break;

      case 'A': // Artistik
        electivesSet.add('Seni Budaya / Desain');
        electivesSet.add('Informatika (DKV)');
        electivesSet.add('Bahasa Inggris Lanjut');
        electivesSet.add('Sosiologi');
        eskulSet.add('Seni Musik & Paduan Suara');
        eskulSet.add('Teater & Seni Peran');
        eskulSet.add('Jurnalistik & Fotografi');
        majorsSet.add('Desain Komunikasi Visual (DKV)');
        majorsSet.add('Sastra & Seni Pertunjukan');
        majorsSet.add('Seni Rupa & Industri Kreatif');
        majorsSet.add('Ilmu Komunikasi & Film');
        careersSet.add('UI/UX Designer / Graphic Artist');
        careersSet.add('Content Creator / Film Maker');
        careersSet.add('Copywriter / Creative Director');
        break;

      case 'S': // Sosial
        electivesSet.add('Sosiologi');
        electivesSet.add('Ekonomi');
        electivesSet.add('Bahasa Indonesia / Inggris Lanjut');
        electivesSet.add('Geografi');
        eskulSet.add('PMR (Palang Merah Remaja)');
        eskulSet.add('Pramuka & Kepedulian Sosial');
        eskulSet.add('OSIS / MPK');
        majorsSet.add('Psikologi');
        majorsSet.add('Ilmu Komunikasi / Humas');
        majorsSet.add('Bimbingan Konseling / Pendidikan');
        majorsSet.add('Kesejahteraan Sosial');
        careersSet.add('Psikolog / Konselor Karir');
        careersSet.add('Guru / Dosen Professional');
        careersSet.add('Public Relations (PR) Specialist');
        careersSet.add('Human Resources (HR) Manager');
        break;

      case 'E': // Enterprising
        electivesSet.add('Ekonomi');
        electivesSet.add('Sosiologi');
        electivesSet.add('Matematika Tingkat Lanjut');
        electivesSet.add('Bahasa Inggris Lanjut');
        eskulSet.add('OSIS / Keorganisasian');
        eskulSet.add('Kewirausahaan / Business Club');
        eskulSet.add('Debat & Public Speaking');
        majorsSet.add('Manajemen & Bisnis');
        majorsSet.add('Pemasaran Digital (Digital Marketing)');
        majorsSet.add('Hubungan Internasional');
        majorsSet.add('Hukum & Kewirausahaan');
        careersSet.add('Startup Founder / Entrepreneur');
        careersSet.add('Marketing Director');
        careersSet.add('Konsultan Bisnis & Strategi');
        careersSet.add('Diplomat / Pengacara');
        break;

      case 'C': // Konvensional
        electivesSet.add('Ekonomi / Akuntansi');
        electivesSet.add('Informatika');
        electivesSet.add('Matematika Tingkat Lanjut');
        eskulSet.add('Koperasi Siswa & Admin');
        eskulSet.add('Pramuka (Kesekretariatan)');
        eskulSet.add('Kelompok Ilmian Akuntansi');
        majorsSet.add('Akuntansi');
        majorsSet.add('Perbankan & Keuangan');
        majorsSet.add('Administrasi Publik / Bisnis');
        majorsSet.add('Manajemen Logistik');
        careersSet.add('Akuntan Publik / Auditor');
        careersSet.add('Financial Analyst');
        careersSet.add('Administrasi Sistem & Database');
        break;
    }
  });

  // 4. Incorporate Top Academic Subjects
  student.nilaiUnggulan.forEach((sub) => {
    if (sub.includes('Matematika')) {
      electivesSet.add('Matematika Tingkat Lanjut');
    } else if (sub.includes('Fisika')) {
      electivesSet.add('Fisika');
    } else if (sub.includes('Biologi')) {
      electivesSet.add('Biologi');
    } else if (sub.includes('Informatika')) {
      electivesSet.add('Informatika');
    } else if (sub.includes('Ekonomi')) {
      electivesSet.add('Ekonomi');
    } else if (sub.includes('Sosiologi')) {
      electivesSet.add('Sosiologi');
    } else if (sub.includes('Inggris')) {
      electivesSet.add('Bahasa Inggris Lanjut');
    }
  });

  // Ensure minimum 4 subjects for Fase F
  const defaultFaseF = [
    'Matematika Tingkat Lanjut',
    'Informatika',
    'Ekonomi',
    'Bahasa Inggris Lanjut',
    'Fisika',
    'Sosiologi',
  ];
  let idx = 0;
  while (electivesSet.size < 4 && idx < defaultFaseF.length) {
    electivesSet.add(defaultFaseF[idx]);
    idx++;
  }

  // Ensure minimum 3 extracurriculars
  const defaultEskul = ['KIR (Karya Ilmiah Remaja)', 'OSIS', 'Pramuka', 'English Club'];
  idx = 0;
  while (eskulSet.size < 3 && idx < defaultEskul.length) {
    eskulSet.add(defaultEskul[idx]);
    idx++;
  }

  // Convert sets to arrays
  const faseFElectives = Array.from(electivesSet).slice(0, 5);
  const extracurriculars = Array.from(eskulSet).slice(0, 4);
  const universityMajors = Array.from(majorsSet).slice(0, 5);
  const careerPaths = Array.from(careersSet).slice(0, 5);

  const topIntelligenceNames = kecerdasan.topIntelligences.length
    ? kecerdasan.topIntelligences.join(', ')
    : 'Linguistik, Logis-Matematika';

  const hollandTopTitle = riasecScores[0]?.name || 'Investigatif';

  const summaryNote = `Berdasarkan rekapitulasi data asesmen (${filledSemestersCount > 0 ? `dengan ${filledSemestersCount} semester terdata` : 'data awal'}), ${student.nama} menunjukkan pola kekuatan akademik dan psikologis yang solid. Gaya belajar dominan ${gayaBelajar.dominant} disokong oleh kecerdasan unggulan (${topIntelligenceNames}) serta kecenderungan karir Holland RIASEC ${hollandTopTitle} (${riasec.hollandCode}). Struktur Kurikulum Merdeka Fase F yang direkomendasikan adalah kombinasi ${faseFElectives.slice(0, 3).join(', ')} untuk mengoptimalkan jalan menuju jurusan ${universityMajors.slice(0, 2).join(' / ')}.`;

  // Comprehensive Detailed Advice Generation
  const saranSiswa = [
    `Optimalkan metode belajar ${gayaBelajar.dominant.toLowerCase()}: ${gayaBelajarStrategy}`,
    `Pertahankan tren positif pada mata pelajaran unggulan (${topReportSubjects.length > 0 ? topReportSubjects.slice(0, 2).map(s => s.subject).join(', ') : student.nilaiUnggulan.slice(0, 2).join(', ')}) dan tingkatkan penguasaan pada mapel pendukung Kurikulum Merdeka.`,
    `Aktif mengikuti ekstrakurikuler ${extracurriculars.slice(0, 2).join(' dan ')} untuk melatih keterampilan lunak (soft skills) dan kepemimpinan.`,
    `Mulai mengeksplorasi silabus perguruan tinggi untuk program studi ${universityMajors.slice(0, 2).join(' & ')} agar memahami portofolio atau tes masuk yang dibutuhkan.`
  ];

  const saranOrangTua = [
    `Memberikan ruang diskusi terbuka mengenai aspirasi cita-cita siswa ("${student.citaCitaSiswa || 'Pengembangan Potensi Diri'}") dan menyelaraskan dengan harapan keluarga.`,
    `Mendukung penyediaan fasilitas belajar yang sesuai dengan tipe ${gayaBelajar.dominant.toLowerCase()} siswa di rumah (misal: ruang yang tertata visual, alat peraga, atau media audio).`,
    `Memantau konsistensi nilai rapor per semester secara bertahap tanpa memberikan tekanan berlebih, dengan fokus pada grafik perbaikan berkelanjutan.`
  ];

  const saranGuruBK = [
    `Memfasilitasi pemilihan kelompok mata pelajaran pilihan Kurikulum Merdeka Fase F (${faseFElectives.join(', ')}) pada saat pemetaan kelas XI.`,
    `Memberikan bimbingan karir berkala mengenai alur penerimaan PTN/PTS (SNBP / SNBT / Jalur Prestasi) berdasarkan rekap nilai rapor semester yang ada.`,
    `Menghubungkan minat ${hollandTopTitle} (${riasec.hollandCode}) siswa dengan program alumni mengajar atau workshop karir di sekolah.`
  ];

  const rencanaAksiKarir = [
    `Fase 1 (Kelas X / XI): Penguatan fondasi nilai rapor pada mapel utama & penetapan mapel pilihan Fase F (${faseFElectives.slice(0, 3).join(', ')}).`,
    `Fase 2 (Kelas XI / XII): Pembentukan portofolio prestasi melalui ekstrakurikuler ${extracurriculars[0] || 'KIR'} & perlombaan akademik/non-akademik.`,
    `Fase 3 (Kelas XII): Pemetaan final jalur masuk Perguruan Tinggi (SNBP / SNBT) untuk jurusan target ${universityMajors.slice(0, 2).join(' atau ')}.`
  ];

  return {
    gayaBelajarStrategy,
    faseFElectives,
    extracurriculars,
    universityMajors,
    careerPaths,
    summaryNote,
    analisisRaporNote,
    saranSiswa,
    saranOrangTua,
    saranGuruBK,
    rencanaAksiKarir,
  };
}
