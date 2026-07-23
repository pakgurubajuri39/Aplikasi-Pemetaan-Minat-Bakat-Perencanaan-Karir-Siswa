import React, { useState, useEffect, useMemo } from 'react';
import {
  User,
  School,
  BookOpen,
  Award,
  Sparkles,
  Sliders,
  HelpCircle,
  CheckCircle2,
  Brain,
  Layers,
  Heart,
  Save,
  RotateCcw,
  Calculator,
  Table,
  Check,
  X,
  FileText,
  AlertCircle,
} from 'lucide-react';
import {
  AssessmentRecord,
  GayaBelajarScore,
  MultipleIntelligencesScore,
  RIASECScore,
  StudentIdentity,
  GayaBelajarType,
  NilaiRaporSubject,
} from '../types';
import {
  GAYA_BELAJAR_QUESTIONS,
  MULTIPLE_INTELLIGENCES_QUESTIONS,
  RIASEC_QUESTIONS,
  MULTIPLE_INTELLIGENCES_INFO,
  RIASEC_DESCRIPTIONS,
} from '../data/assessmentQuestions';
import { calculateRecommendations } from '../data/recommendationEngine';

interface AssessmentFormProps {
  initialRecord?: AssessmentRecord | null;
  onSaveRecord: (record: AssessmentRecord) => void;
  onCancel?: () => void;
}

const DEFAULT_SUBJECTS = [
  'Matematika',
  'Bahasa Indonesia',
  'Bahasa Inggris',
  'Informatika',
  'Fisika',
  'Kimia',
  'Biologi',
  'Ekonomi',
  'Sosiologi',
  'Geografi',
  'Sejarah',
  'Seni Budaya',
];

export const AssessmentForm: React.FC<AssessmentFormProps> = ({
  initialRecord,
  onSaveRecord,
  onCancel,
}) => {
  // Identity State
  const [nama, setNama] = useState(initialRecord?.student.nama || '');
  const [nisn, setNisn] = useState(initialRecord?.student.nisn || '');
  const [kelas, setKelas] = useState(initialRecord?.student.kelas || 'X-Merdeka 1');
  const [sekolah, setSekolah] = useState(initialRecord?.student.sekolah || 'SMA Negeri 1 Jakarta');
  const [nilaiUnggulan, setNilaiUnggulan] = useState<string[]>(
    initialRecord?.student.nilaiUnggulan || ['Matematika', 'Informatika']
  );
  const [harapanOrangTua, setHarapanOrangTua] = useState(
    initialRecord?.student.harapanOrangTua || ''
  );
  const [citaCitaSiswa, setCitaCitaSiswa] = useState(
    initialRecord?.student.citaCitaSiswa || ''
  );
  const [catatanGuruBK, setCatatanGuruBK] = useState(
    initialRecord?.student.catatanGuruBK || ''
  );
  const [tanggalAsesmen, setTanggalAsesmen] = useState(
    initialRecord?.student.tanggalAsesmen || new Date().toISOString().split('T')[0]
  );

  // Toggle state whether Nilai Rapor is used in analysis or not
  const [useRapor, setUseRapor] = useState<boolean>(() => {
    if (initialRecord) {
      return !!(initialRecord.student.nilaiRapor && initialRecord.student.nilaiRapor.length > 0);
    }
    return true; // Default enabled, can be toggled off
  });

  // Report Card Grades State (Nilai Rapor Semester 1-5)
  const [raporGrades, setRaporGrades] = useState<NilaiRaporSubject[]>(() => {
    if (initialRecord?.student.nilaiRapor && initialRecord.student.nilaiRapor.length > 0) {
      return initialRecord.student.nilaiRapor;
    }
    // Default 1-Semester template for new assessment
    return DEFAULT_SUBJECTS.map((sub) => {
      let sem1Val: number | null = null;
      if (sub === 'Matematika') sem1Val = 88;
      else if (sub === 'Informatika') sem1Val = 92;
      else if (sub === 'Fisika') sem1Val = 85;
      else if (sub === 'Bahasa Inggris') sem1Val = 86;
      else if (sub === 'Bahasa Indonesia') sem1Val = 84;
      else if (sub === 'Kimia') sem1Val = 82;

      return {
        subject: sub,
        sem1: sem1Val,
        sem2: null,
        sem3: null,
        sem4: null,
        sem5: null,
        rataRata: sem1Val,
      };
    });
  });

  // Assessment Input Mode: 'quiz' or 'slider'
  const [inputMode, setInputMode] = useState<'quiz' | 'slider'>('quiz');
  const [activeQuizTab, setActiveQuizTab] = useState<'vak' | 'mi' | 'riasec'>('vak');

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, { type: string; points: number }>>({});

  // Slider State - Gaya Belajar
  const [visualScore, setVisualScore] = useState<number>(
    initialRecord?.gayaBelajar.visual || 50
  );
  const [auditoriScore, setAuditoriScore] = useState<number>(
    initialRecord?.gayaBelajar.auditori || 35
  );
  const [kinestetikScore, setKinestetikScore] = useState<number>(
    initialRecord?.gayaBelajar.kinestetik || 25
  );

  // Slider State - 8 Kecerdasan Majemuk
  const [miScores, setMiScores] = useState<Record<string, number>>({
    linguistik: initialRecord?.kecerdasan.linguistik || 75,
    logisMatematika: initialRecord?.kecerdasan.logisMatematika || 85,
    spasial: initialRecord?.kecerdasan.spasial || 80,
    musikal: initialRecord?.kecerdasan.musikal || 60,
    kinestetik: initialRecord?.kecerdasan.kinestetik || 65,
    interpersonal: initialRecord?.kecerdasan.interpersonal || 70,
    intrapersonal: initialRecord?.kecerdasan.intrapersonal || 80,
    naturalis: initialRecord?.kecerdasan.naturalis || 55,
  });

  // Slider State - RIASEC
  const [riasecScores, setRiasecScores] = useState<Record<string, number>>({
    realistis: initialRecord?.riasec.realistis || 65,
    investigatif: initialRecord?.riasec.investigatif || 85,
    artistik: initialRecord?.riasec.artistik || 70,
    sosial: initialRecord?.riasec.sosial || 60,
    enterprising: initialRecord?.riasec.enterprising || 75,
    konvensional: initialRecord?.riasec.konvensional || 60,
  });

  useEffect(() => {
    if (initialRecord) {
      setNama(initialRecord.student.nama);
      setNisn(initialRecord.student.nisn);
      setKelas(initialRecord.student.kelas);
      setSekolah(initialRecord.student.sekolah);
      setNilaiUnggulan(initialRecord.student.nilaiUnggulan);
      setHarapanOrangTua(initialRecord.student.harapanOrangTua);
      setCitaCitaSiswa(initialRecord.student.citaCitaSiswa);
      setCatatanGuruBK(initialRecord.student.catatanGuruBK || '');
      setTanggalAsesmen(initialRecord.student.tanggalAsesmen);

      const hasRapor = !!(initialRecord.student.nilaiRapor && initialRecord.student.nilaiRapor.length > 0);
      setUseRapor(hasRapor);
      if (hasRapor && initialRecord.student.nilaiRapor) {
        setRaporGrades(initialRecord.student.nilaiRapor);
      }

      setVisualScore(initialRecord.gayaBelajar.visual);
      setAuditoriScore(initialRecord.gayaBelajar.auditori);
      setKinestetikScore(initialRecord.gayaBelajar.kinestetik);

      setMiScores({
        linguistik: initialRecord.kecerdasan.linguistik,
        logisMatematika: initialRecord.kecerdasan.logisMatematika,
        spasial: initialRecord.kecerdasan.spasial,
        musikal: initialRecord.kecerdasan.musikal,
        kinestetik: initialRecord.kecerdasan.kinestetik,
        interpersonal: initialRecord.kecerdasan.interpersonal,
        intrapersonal: initialRecord.kecerdasan.intrapersonal,
        naturalis: initialRecord.kecerdasan.naturalis,
      });

      setRiasecScores({
        realistis: initialRecord.riasec.realistis,
        investigatif: initialRecord.riasec.investigatif,
        artistik: initialRecord.riasec.artistik,
        sosial: initialRecord.riasec.sosial,
        enterprising: initialRecord.riasec.enterprising,
        konvensional: initialRecord.riasec.konvensional,
      });
    }
  }, [initialRecord]);

  // Handle Rapor Grade Input
  const handleGradeChange = (
    subjectName: string,
    field: 'sem1' | 'sem2' | 'sem3' | 'sem4' | 'sem5',
    val: string
  ) => {
    const trimmed = val.trim();
    const parsed = parseFloat(trimmed);
    const numVal = trimmed === '' || isNaN(parsed) ? null : Math.min(100, Math.max(0, parsed));

    setRaporGrades((prev) =>
      prev.map((item) => {
        if (item.subject === subjectName) {
          const updated = { ...item, [field]: numVal };
          // Calculate average of non-null semesters
          const filled = [updated.sem1, updated.sem2, updated.sem3, updated.sem4, updated.sem5].filter(
            (v): v is number => v !== null && v !== undefined && !isNaN(v)
          );
          const avg =
            filled.length > 0
              ? Math.round((filled.reduce((a, b) => a + b, 0) / filled.length) * 10) / 10
              : null;
          return { ...updated, rataRata: avg };
        }
        return item;
      })
    );
  };

  // Preset 1 Semester Mode (Clear sem2..sem5, keep sem1)
  const setOnlySem1Mode = () => {
    setRaporGrades((prev) =>
      prev.map((item) => {
        const sem1Val = item.sem1 !== null && item.sem1 !== undefined ? item.sem1 : null;
        return {
          ...item,
          sem1: sem1Val,
          sem2: null,
          sem3: null,
          sem4: null,
          sem5: null,
          rataRata: sem1Val,
        };
      })
    );
  };

  // Clear all grades
  const clearAllRaporGrades = () => {
    setRaporGrades((prev) =>
      prev.map((item) => ({
        ...item,
        sem1: null,
        sem2: null,
        sem3: null,
        sem4: null,
        sem5: null,
        rataRata: null,
      }))
    );
  };

  // Derived Top Subjects from Rapor
  const calculatedTopSubjects = useMemo(() => {
    const valid = raporGrades.filter((g) => g.rataRata !== null && g.rataRata !== undefined);
    valid.sort((a, b) => (b.rataRata || 0) - (a.rataRata || 0));
    return valid.slice(0, 4).map((g) => g.subject);
  }, [raporGrades]);

  const toggleSubject = (subject: string) => {
    if (nilaiUnggulan.includes(subject)) {
      setNilaiUnggulan(nilaiUnggulan.filter((s) => s !== subject));
    } else {
      if (nilaiUnggulan.length < 5) {
        setNilaiUnggulan([...nilaiUnggulan, subject]);
      }
    }
  };

  const handleQuizSelect = (questionId: number, type: string, points: number) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionId]: { type, points },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nama.trim()) {
      alert('Mohon isi nama lengkap siswa.');
      return;
    }

    // Prepare Nilai Rapor Data (if used)
    const processedRapor: NilaiRaporSubject[] = useRapor
      ? raporGrades.map((g) => {
          const filled = [g.sem1, g.sem2, g.sem3, g.sem4, g.sem5].filter(
            (v): v is number => v !== null && v !== undefined && !isNaN(v)
          );
          const avg = filled.length > 0 ? Math.round((filled.reduce((a, b) => a + b, 0) / filled.length) * 10) / 10 : null;
          return { ...g, rataRata: avg };
        })
      : [];

    // Determine final Mapel Unggulan
    const finalUnggulan =
      nilaiUnggulan.length > 0
        ? nilaiUnggulan
        : calculatedTopSubjects.length > 0
        ? calculatedTopSubjects
        : ['Matematika', 'Informatika'];

    // 1. Calculate Gaya Belajar
    let vis = visualScore;
    let aud = auditoriScore;
    let kin = kinestetikScore;

    if (inputMode === 'quiz') {
      let vPoints = 0;
      let aPoints = 0;
      let kPoints = 0;
      GAYA_BELAJAR_QUESTIONS.forEach((q) => {
        const ans = quizAnswers[q.id];
        if (ans) {
          if (ans.type === 'visual') vPoints += ans.points;
          if (ans.type === 'auditori') aPoints += ans.points;
          if (ans.type === 'kinestetik') kPoints += ans.points;
        }
      });
      const totalPoints = vPoints + aPoints + kPoints;
      if (totalPoints > 0) {
        vis = Math.round((vPoints / totalPoints) * 100);
        aud = Math.round((aPoints / totalPoints) * 100);
        kin = Math.max(0, 100 - (vis + aud));
      }
    }

    let dominantStyle: GayaBelajarType = 'Visual';
    if (aud >= vis && aud >= kin) dominantStyle = 'Auditori';
    else if (kin >= vis && kin >= aud) dominantStyle = 'Kinestetik';

    const gayaBelajarObj: GayaBelajarScore = {
      visual: vis,
      auditori: aud,
      kinestetik: kin,
      dominant: dominantStyle,
    };

    // 2. Calculate 8 Kecerdasan Majemuk
    let computedMI = { ...miScores };
    if (inputMode === 'quiz') {
      const miSums: Record<string, number> = {
        linguistik: 0,
        logisMatematika: 0,
        spasial: 0,
        musikal: 0,
        kinestetik: 0,
        interpersonal: 0,
        intrapersonal: 0,
        naturalis: 0,
      };
      MULTIPLE_INTELLIGENCES_QUESTIONS.forEach((q) => {
        const ans = quizAnswers[q.id];
        if (ans && miSums[ans.type] !== undefined) {
          miSums[ans.type] += ans.points;
        }
      });
      // Merge with base defaults if quiz was filled
      Object.keys(miSums).forEach((key) => {
        if (miSums[key] > 0) {
          computedMI[key] = Math.min(100, miSums[key]);
        }
      });
    }

    const miEntries = Object.entries(computedMI).map(([k, score]) => {
      const info = MULTIPLE_INTELLIGENCES_INFO.find((i) => i.key === k);
      return { key: k, label: info?.label || k, score: Number(score) || 0 };
    });
    miEntries.sort((a, b) => b.score - a.score);
    const top3MI = miEntries.slice(0, 3).map((item) => item.label);

    const kecerdasanObj: MultipleIntelligencesScore = {
      linguistik: computedMI.linguistik || 70,
      logisMatematika: computedMI.logisMatematika || 70,
      spasial: computedMI.spasial || 70,
      musikal: computedMI.musikal || 60,
      kinestetik: computedMI.kinestetik || 65,
      interpersonal: computedMI.interpersonal || 70,
      intrapersonal: computedMI.intrapersonal || 75,
      naturalis: computedMI.naturalis || 50,
      topIntelligences: top3MI,
    };

    // 3. Calculate Holland Code RIASEC
    let computedRIASEC = { ...riasecScores };
    if (inputMode === 'quiz') {
      const rSums: Record<string, number> = {
        realistis: 0,
        investigatif: 0,
        artistik: 0,
        sosial: 0,
        enterprising: 0,
        konvensional: 0,
      };
      RIASEC_QUESTIONS.forEach((q) => {
        const ans = quizAnswers[q.id];
        if (ans && rSums[ans.type] !== undefined) {
          rSums[ans.type] += ans.points;
        }
      });
      Object.keys(rSums).forEach((key) => {
        if (rSums[key] > 0) {
          computedRIASEC[key] = Math.min(100, rSums[key]);
        }
      });
    }

    const rEntries = [
      { code: 'R', score: computedRIASEC.realistis },
      { code: 'I', score: computedRIASEC.investigatif },
      { code: 'A', score: computedRIASEC.artistik },
      { code: 'S', score: computedRIASEC.sosial },
      { code: 'E', score: computedRIASEC.enterprising },
      { code: 'C', score: computedRIASEC.konvensional },
    ].sort((a, b) => b.score - a.score);

    const hollandCode = rEntries
      .slice(0, 3)
      .map((item) => item.code)
      .join('');

    const riasecObj: RIASECScore = {
      realistis: computedRIASEC.realistis,
      investigatif: computedRIASEC.investigatif,
      artistik: computedRIASEC.artistik,
      sosial: computedRIASEC.sosial,
      enterprising: computedRIASEC.enterprising,
      konvensional: computedRIASEC.konvensional,
      hollandCode,
    };

    // 4. Student Identity
    const studentIdentity: StudentIdentity = {
      nama: nama.trim(),
      nisn: nisn.trim() || '000' + Math.floor(100000 + Math.random() * 900000),
      kelas,
      sekolah,
      nilaiRapor: processedRapor,
      nilaiUnggulan: finalUnggulan,
      harapanOrangTua: harapanOrangTua || 'Mendukung karir dan potensi terbaik anak.',
      citaCitaSiswa: citaCitaSiswa || 'Mengembangkan bakat profesional di bidang impian.',
      catatanGuruBK: catatanGuruBK || 'Memiliki motivasi belajar positif.',
      tanggalAsesmen,
    };

    // 5. Generate Recommendations
    const recs = calculateRecommendations(
      studentIdentity,
      gayaBelajarObj,
      kecerdasanObj,
      riasecObj
    );

    const fullRecord: AssessmentRecord = {
      id: initialRecord?.id || 'std-' + Date.now(),
      student: studentIdentity,
      gayaBelajar: gayaBelajarObj,
      kecerdasan: kecerdasanObj,
      riasec: riasecObj,
      recommendations: recs,
      createdAt: initialRecord?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSaveRecord(fullRecord);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl mx-auto py-4">
      {/* Form Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-indigo-400 font-semibold text-xs uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Form Asesmen Kurikulum Merdeka</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold">
              {initialRecord ? 'Edit Data Pemetaan Siswa' : 'Input Asesmen Pemetaan Baru'}
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Lengkapi identitas, nilai rapor semester 1-5, serta kuesioner pemetaan gaya belajar &amp; karir.
            </p>
          </div>

          {/* Input Mode Selector */}
          <div className="bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/80 flex items-center space-x-1 shrink-0">
            <button
              type="button"
              onClick={() => setInputMode('quiz')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 ${
                inputMode === 'quiz'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Kuesioner Pertanyaan</span>
            </button>
            <button
              type="button"
              onClick={() => setInputMode('slider')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 ${
                inputMode === 'slider'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Skor Direct Slider</span>
            </button>
          </div>
        </div>
      </div>

      {/* 1. IDENTITAS SISWA & ORANG TUA */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg">1. Identitas &amp; Latar Belakang Siswa</h3>
            <p className="text-slate-500 text-xs">Data pokok siswa dan aspirasi akademik orang tua/siswa.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Nama Lengkap Siswa <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Muhammad Bintang Ramadhan"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-slate-900 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">NISN Siswa</label>
            <input
              type="text"
              value={nisn}
              onChange={(e) => setNisn(e.target.value)}
              placeholder="005xxxxxxx"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 text-slate-900 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Kelas</label>
            <input
              type="text"
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
              placeholder="Contoh: X-Merdeka 1 / XI MIPA 2"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 text-slate-900 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Sekolah</label>
            <input
              type="text"
              value={sekolah}
              onChange={(e) => setSekolah(e.target.value)}
              placeholder="SMA Negeri 1 Jakarta"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 text-slate-900 font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Tanggal Asesmen</label>
            <input
              type="date"
              value={tanggalAsesmen}
              onChange={(e) => setTanggalAsesmen(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 text-slate-900 font-medium"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Cita-Cita Siswa</label>
            <textarea
              rows={2}
              value={citaCitaSiswa}
              onChange={(e) => setCitaCitaSiswa(e.target.value)}
              placeholder="Contoh: Ingin menjadi AI Software Engineer di perusahaan teknologi..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-indigo-500 text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Harapan Orang Tua</label>
            <textarea
              rows={2}
              value={harapanOrangTua}
              onChange={(e) => setHarapanOrangTua(e.target.value)}
              placeholder="Contoh: Menjadi profesional mandiri di bidang sains &amp; teknologi..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-indigo-500 text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Catatan Guru BK</label>
            <textarea
              rows={2}
              value={catatanGuruBK}
              onChange={(e) => setCatatanGuruBK(e.target.value)}
              placeholder="Contoh: Memiliki minat tinggi pada matematika dan pemecahan masalah..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-indigo-500 text-slate-900"
            />
          </div>
        </div>
      </div>

      {/* 2. INPUT NILAI RAPOR SEMESTER 1 - 5 (OPSIONAL / OPSI GUNAKAN ATAU TIDAK) */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-xl transition-colors ${useRapor ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>
              <Table className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-slate-900 text-lg">2. Input Nilai Rapor (Semester 1 - 5)</h3>
                <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${useRapor ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-slate-200 text-slate-700 border-slate-300'}`}>
                  {useRapor ? 'Status: Digunakan' : 'Status: Tidak Digunakan'}
                </span>
              </div>
              <p className="text-slate-500 text-xs mt-0.5">
                Pilih apakah nilai rapor akan disertakan dalam analisis atau analisis dijalankan murni berbasis tes psikologi/minat.
              </p>
            </div>
          </div>

          {/* Tombol Opsi Gunakan / Tidak Menggunakan Nilai Rapor */}
          <div className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-200 shrink-0">
            <button
              type="button"
              onClick={() => setUseRapor(true)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center space-x-1.5 ${
                useRapor
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>Gunakan Rapor</span>
            </button>
            <button
              type="button"
              onClick={() => setUseRapor(false)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center space-x-1.5 ${
                !useRapor
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <X className="w-4 h-4" />
              <span>Tidak Menggunakan Rapor</span>
            </button>
          </div>
        </div>

        {useRapor ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
              <span className="font-semibold text-slate-700">Aksi Cepat Pengisian Rapor:</span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={setOnlySem1Mode}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Fokus 1 Semester (Sem 1 Only)</span>
                </button>
                <button
                  type="button"
                  onClick={clearAllRaporGrades}
                  className="bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors"
                >
                  Kosongkan Nilai
                </button>
                <div className="bg-emerald-100/80 border border-emerald-300 px-3 py-1.5 rounded-xl text-xs text-emerald-950 font-bold flex items-center gap-1.5">
                  <Calculator className="w-4 h-4 text-emerald-700" />
                  <span>Rata-Rata Otomatis</span>
                </div>
              </div>
            </div>

            {/* Informative Banner */}
            <div className="bg-emerald-50/80 border-l-4 border-emerald-600 p-3.5 rounded-r-xl text-xs text-emerald-950 space-y-1">
              <span className="font-bold block">💡 Fleksibilitas Pengisian Rapor:</span>
              <p className="leading-relaxed">
                Sistem secara otomatis menghitung rata-rata kumulatif berdasarkan semester yang terisi saja.
                Jika siswa baru memiliki nilai <strong>Semester 1</strong>, Anda cukup mengisikan kolom Semester 1 dan mengosongkan Semester 2-5. Rekomendasi mata pelajaran Fase F dan perguruan tinggi akan langsung disesuaikan!
              </p>
            </div>

            {/* Nilai Rapor Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100/80 border-y border-slate-200 text-slate-700 font-bold uppercase">
                    <th className="py-2.5 px-3 min-w-[160px]">Mata Pelajaran</th>
                    <th className="py-2.5 px-2 text-center w-20">Sem 1</th>
                    <th className="py-2.5 px-2 text-center w-20">Sem 2</th>
                    <th className="py-2.5 px-2 text-center w-20">Sem 3</th>
                    <th className="py-2.5 px-2 text-center w-20">Sem 4</th>
                    <th className="py-2.5 px-2 text-center w-20">Sem 5</th>
                    <th className="py-2.5 px-3 text-center w-28 bg-emerald-100/60 text-emerald-950">Rata-Rata</th>
                    <th className="py-2.5 px-3 text-center w-28">Status Unggulan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {raporGrades.map((grade) => {
                    const isSelected = nilaiUnggulan.includes(grade.subject);
                    return (
                      <tr key={grade.subject} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-2 px-3 font-semibold text-slate-800">{grade.subject}</td>
                        <td className="py-1.5 px-1 text-center">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="-"
                            value={grade.sem1 !== null && grade.sem1 !== undefined ? grade.sem1 : ''}
                            onChange={(e) => handleGradeChange(grade.subject, 'sem1', e.target.value)}
                            className="w-16 px-1.5 py-1 text-center bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono font-semibold focus:bg-white focus:ring-1 focus:ring-indigo-500"
                          />
                        </td>
                        <td className="py-1.5 px-1 text-center">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="-"
                            value={grade.sem2 !== null && grade.sem2 !== undefined ? grade.sem2 : ''}
                            onChange={(e) => handleGradeChange(grade.subject, 'sem2', e.target.value)}
                            className="w-16 px-1.5 py-1 text-center bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono font-semibold focus:bg-white focus:ring-1 focus:ring-indigo-500"
                          />
                        </td>
                        <td className="py-1.5 px-1 text-center">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="-"
                            value={grade.sem3 !== null && grade.sem3 !== undefined ? grade.sem3 : ''}
                            onChange={(e) => handleGradeChange(grade.subject, 'sem3', e.target.value)}
                            className="w-16 px-1.5 py-1 text-center bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono font-semibold focus:bg-white focus:ring-1 focus:ring-indigo-500"
                          />
                        </td>
                        <td className="py-1.5 px-1 text-center">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="-"
                            value={grade.sem4 !== null && grade.sem4 !== undefined ? grade.sem4 : ''}
                            onChange={(e) => handleGradeChange(grade.subject, 'sem4', e.target.value)}
                            className="w-16 px-1.5 py-1 text-center bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono font-semibold focus:bg-white focus:ring-1 focus:ring-indigo-500"
                          />
                        </td>
                        <td className="py-1.5 px-1 text-center">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="-"
                            value={grade.sem5 !== null && grade.sem5 !== undefined ? grade.sem5 : ''}
                            onChange={(e) => handleGradeChange(grade.subject, 'sem5', e.target.value)}
                            className="w-16 px-1.5 py-1 text-center bg-slate-50 border border-slate-300 rounded-lg text-xs font-mono font-semibold focus:bg-white focus:ring-1 focus:ring-indigo-500"
                          />
                        </td>
                        <td className="py-2 px-3 text-center bg-emerald-50/50">
                          <span className={`font-mono font-extrabold text-xs px-2 py-0.5 rounded ${grade.rataRata ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'text-slate-400'}`}>
                            {grade.rataRata !== null && grade.rataRata !== undefined ? grade.rataRata : '-'}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-center">
                          <button
                            type="button"
                            onClick={() => toggleSubject(grade.subject)}
                            className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all ${
                              isSelected
                                ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
                            }`}
                          >
                            {isSelected ? '★ Unggulan' : '+ Sorot'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="bg-amber-50/90 border border-amber-200 p-4.5 rounded-xl text-amber-950 text-xs space-y-2">
            <div className="flex items-center space-x-2 font-bold text-amber-900 text-sm">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Mode Analisis Tanpa Nilai Rapor Aktif</span>
            </div>
            <p className="leading-relaxed text-slate-700">
              Pengisian nilai rapor dinonaktifkan. <strong>Analisis pemetaan tetap dapat dijalankan 100% lengkap dan akurat</strong> berdasarkan kuesioner Gaya Belajar (VAK), 8 Kecerdasan Majemuk Howard Gardner, Tipe Karir Holland (RIASEC), serta Pilihan Mata Pelajaran Unggulan &amp; Cita-Cita Siswa.
            </p>
          </div>
        )}

        {/* Selected Highlight Badge */}
        <div className="p-3.5 bg-indigo-50/60 rounded-xl border border-indigo-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-indigo-950">
            Mapel Unggulan Terpilih untuk Pemetaan ({nilaiUnggulan.length}/5):
          </span>
          <div className="flex flex-wrap gap-1.5">
            {nilaiUnggulan.map((sub) => (
              <span
                key={sub}
                onClick={() => toggleSubject(sub)}
                className="bg-indigo-600 text-white px-2.5 py-0.5 rounded-md font-bold text-xs cursor-pointer hover:bg-indigo-700 flex items-center gap-1"
              >
                <span>{sub}</span>
                <span className="text-indigo-200 font-normal">×</span>
              </span>
            ))}
            {nilaiUnggulan.length === 0 && (
              <span className="text-indigo-700 italic">Sistem akan otomatis memakai mapel rata-rata tertinggi dari rapor.</span>
            )}
          </div>
        </div>
      </div>

      {/* 3. KUESIONER PEMETAAN MINAT & KARIR (QUIZ MODE) */}
      {inputMode === 'quiz' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-lg">3. Kuesioner Pemetaan Minat, Bakat &amp; Karir</h3>
                <p className="text-slate-500 text-xs">Jawab pertanyaan berikut untuk menyimpulkan gaya belajar, kecerdasan majemuk, dan riasec.</p>
              </div>
            </div>

            {/* Quiz Navigation Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setActiveQuizTab('vak')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeQuizTab === 'vak'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Gaya Belajar ({GAYA_BELAJAR_QUESTIONS.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveQuizTab('mi')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeQuizTab === 'mi'
                    ? 'bg-purple-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Kecerdasan Majemuk ({MULTIPLE_INTELLIGENCES_QUESTIONS.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveQuizTab('riasec')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeQuizTab === 'riasec'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Karir RIASEC ({RIASEC_QUESTIONS.length})
              </button>
            </div>
          </div>

          {/* TAB 1: GAYA BELAJAR VAK */}
          {activeQuizTab === 'vak' && (
            <div className="space-y-6">
              <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-blue-950 text-xs flex justify-between items-center">
                <span>Pilih Opsi yang Paling Menggambarkan Kebiasaan Belajar Siswa:</span>
                <span className="font-bold font-mono">Gaya Belajar VAK</span>
              </div>

              <div className="space-y-5">
                {GAYA_BELAJAR_QUESTIONS.map((q, idx) => (
                  <div key={q.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <p className="font-semibold text-slate-900 text-xs sm:text-sm">
                      <span className="text-blue-600 font-extrabold mr-1.5">{idx + 1}.</span>
                      {q.question}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = quizAnswers[q.id]?.type === opt.type;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => handleQuizSelect(q.id, opt.type, opt.points)}
                            className={`p-3 rounded-xl border text-left text-xs font-medium transition-all flex items-center justify-between ${
                              isSelected
                                ? 'bg-blue-600 text-white border-blue-700 shadow-sm'
                                : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {isSelected && <CheckCircle2 className="w-4 h-4 text-white shrink-0 ml-2" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: 8 KECERDASAN MAJEMUK */}
          {activeQuizTab === 'mi' && (
            <div className="space-y-6">
              <div className="p-3.5 bg-purple-50 border border-purple-200 rounded-xl text-purple-950 text-xs flex justify-between items-center">
                <span>Pilih Tingkat Kesesuaian Pernyataan dengan Kecerdasan Siswa (Howard Gardner):</span>
                <span className="font-bold font-mono">8 Kecerdasan Majemuk</span>
              </div>

              <div className="space-y-5">
                {MULTIPLE_INTELLIGENCES_QUESTIONS.map((q, idx) => (
                  <div key={q.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <p className="font-semibold text-slate-900 text-xs sm:text-sm">
                      <span className="text-purple-600 font-extrabold mr-1.5">{idx + 1}.</span>
                      {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = quizAnswers[q.id]?.points === opt.points && quizAnswers[q.id]?.type === opt.type;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => handleQuizSelect(q.id, opt.type, opt.points)}
                            className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all flex items-center justify-between ${
                              isSelected
                                ? 'bg-purple-600 text-white border-purple-700 shadow-sm'
                                : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {isSelected && <CheckCircle2 className="w-4 h-4 text-white shrink-0 ml-1" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: RIASEC HOLLAND CODE */}
          {activeQuizTab === 'riasec' && (
            <div className="space-y-6">
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-950 text-xs flex justify-between items-center">
                <span>Pilih Tingkat Minat Karir Berdasarkan Kerangka Holland RIASEC:</span>
                <span className="font-bold font-mono">Holland Code</span>
              </div>

              <div className="space-y-5">
                {RIASEC_QUESTIONS.map((q, idx) => (
                  <div key={q.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                    <p className="font-semibold text-slate-900 text-xs sm:text-sm">
                      <span className="text-emerald-600 font-extrabold mr-1.5">{idx + 1}.</span>
                      {q.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = quizAnswers[q.id]?.points === opt.points && quizAnswers[q.id]?.type === opt.type;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            onClick={() => handleQuizSelect(q.id, opt.type, opt.points)}
                            className={`p-2.5 rounded-xl border text-left text-xs font-medium transition-all flex items-center justify-between ${
                              isSelected
                                ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                                : 'bg-white hover:bg-slate-100 text-slate-800 border-slate-200'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {isSelected && <CheckCircle2 className="w-4 h-4 text-white shrink-0 ml-1" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* DIRECT SLIDER MODE (OPTIONAL OVERRIDE) */}
      {inputMode === 'slider' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-8">
          <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-xl">
            <strong>Mode Direct Slider:</strong> Masukkan persentase skor hasil tes psikotes atau asesmen luar secara langsung.
          </div>

          {/* Gaya Belajar Sliders */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 text-sm border-b pb-2">A. Gaya Belajar VAK (%)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="font-semibold block mb-1">Visual: {visualScore}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={visualScore}
                  onChange={(e) => setVisualScore(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Auditori: {auditoriScore}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={auditoriScore}
                  onChange={(e) => setAuditoriScore(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
              <div>
                <label className="font-semibold block mb-1">Kinestetik: {kinestetikScore}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={kinestetikScore}
                  onChange={(e) => setKinestetikScore(Number(e.target.value))}
                  className="w-full accent-amber-600"
                />
              </div>
            </div>
          </div>

          {/* 8 Kecerdasan Sliders */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 text-sm border-b pb-2">B. 8 Kecerdasan Majemuk Howard Gardner (%)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              {MULTIPLE_INTELLIGENCES_INFO.map((item) => (
                <div key={item.key} className="p-3 bg-slate-50 rounded-xl border">
                  <label className="font-semibold block mb-1 text-slate-800">{item.label}</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={miScores[item.key] || 50}
                      onChange={(e) => setMiScores({ ...miScores, [item.key]: Number(e.target.value) })}
                      className="w-full accent-purple-600"
                    />
                    <span className="font-mono font-bold text-purple-700 w-8">{miScores[item.key] || 50}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIASEC Sliders */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 text-sm border-b pb-2">C. Kerangka Karir Holland RIASEC (%)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              {Object.entries(RIASEC_DESCRIPTIONS).map(([code, info]) => {
                const keyMap: Record<string, string> = {
                  R: 'realistis',
                  I: 'investigatif',
                  A: 'artistik',
                  S: 'sosial',
                  E: 'enterprising',
                  C: 'konvensional',
                };
                const key = keyMap[code];
                return (
                  <div key={code} className="p-3 bg-slate-50 rounded-xl border">
                    <label className="font-semibold block mb-1 text-slate-800">{info.title}</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={riasecScores[key] || 50}
                        onChange={(e) => setRiasecScores({ ...riasecScores, [key]: Number(e.target.value) })}
                        className="w-full accent-emerald-600"
                      />
                      <span className="font-mono font-bold text-emerald-700 w-8">{riasecScores[key] || 50}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ACTION BOTTOM BAR */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-md">
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Batal</span>
          </button>
        ) : (
          <div />
        )}

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl text-xs sm:text-sm font-bold shadow-lg shadow-indigo-200 flex items-center space-x-2 transition-all transform active:scale-95"
        >
          <Save className="w-4 h-4" />
          <span>Simpan &amp; Tampilkan Analisis Pemetaan</span>
        </button>
      </div>
    </form>
  );
};
