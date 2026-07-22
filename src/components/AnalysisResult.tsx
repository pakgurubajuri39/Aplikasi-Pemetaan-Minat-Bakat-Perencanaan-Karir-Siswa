import React from 'react';
import {
  User,
  Brain,
  Layers,
  Heart,
  BookOpen,
  Award,
  GraduationCap,
  Briefcase,
  Printer,
  Edit,
  CheckCircle,
  Sparkles,
  ArrowLeft,
  Share2,
} from 'lucide-react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { AssessmentRecord } from '../types';

interface AnalysisResultProps {
  record: AssessmentRecord;
  onPrint: () => void;
  onEdit: () => void;
  onBackToHistory: () => void;
}

export const AnalysisResult: React.FC<AnalysisResultProps> = ({
  record,
  onPrint,
  onEdit,
  onBackToHistory,
}) => {
  const { student, gayaBelajar, kecerdasan, riasec, recommendations } = record;

  return (
    <div className="space-y-8 max-w-5xl mx-auto py-4">
      {/* Action Navigation Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
        <button
          onClick={onBackToHistory}
          className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 font-semibold text-xs sm:text-sm px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Riwayat</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onEdit}
            className="flex items-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors"
          >
            <Edit className="w-4 h-4" />
            <span>Edit Data</span>
          </button>

          <button
            onClick={onPrint}
            className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-md shadow-indigo-200 transition-all transform active:scale-95"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Rapor Pemetaan (A4 / PDF)</span>
          </button>
        </div>
      </div>

      {/* Student Profile Card Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2">
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 px-3 py-1 rounded-full text-xs font-semibold">
                Hasil Pemetaan Siswa
              </span>
              <span className="text-slate-400 text-xs">
                Tanggal Asesmen: {student.tanggalAsesmen}
              </span>
            </div>
            <span className="text-xs font-mono bg-slate-800 text-slate-300 px-2.5 py-1 rounded-lg">
              NISN: {student.nisn}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                {student.nama}
              </h2>
              <p className="text-slate-300 text-sm font-medium">
                Kelas: <span className="text-indigo-400 font-bold">{student.kelas}</span> &bull; {student.sekolah}
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-xs text-slate-300">
                <span className="font-semibold text-slate-400">Mapel Unggulan:</span>
                {student.nilaiUnggulan.map((m, i) => (
                  <span key={i} className="bg-slate-800 text-slate-200 px-2 py-0.5 rounded border border-slate-700">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700/80 space-y-2 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Holland Code (RIASEC):</span>
                <span className="text-emerald-400 font-extrabold text-lg tracking-wider">
                  {riasec.hollandCode}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Gaya Belajar Dominan:</span>
                <span className="text-blue-300 font-bold text-sm">
                  {gayaBelajar.dominant}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rangkuman Eksekutif Analysis Summary */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-5 text-indigo-950 space-y-2">
        <h4 className="font-bold text-sm flex items-center space-x-2 text-indigo-900">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span>Rangkuman Matriks Pemetaan Kurikulum Merdeka</span>
        </h4>
        <p className="text-xs sm:text-sm text-indigo-900/90 leading-relaxed">
          {recommendations.summaryNote}
        </p>
      </div>

      {/* Nilai Rapor Semester 1 - 5 Table */}
      {student.nilaiRapor && student.nilaiRapor.length > 0 && (() => {
        let maxSem = 0;
        student.nilaiRapor.forEach((nr) => {
          [nr.sem1, nr.sem2, nr.sem3, nr.sem4, nr.sem5].forEach((v, i) => {
            if (v !== null && v !== undefined && !isNaN(v)) {
              if (i + 1 > maxSem) maxSem = i + 1;
            }
          });
        });

        return (
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">Rekapitulasi Nilai Rapor (Semester 1 - 5)</h3>
                  <p className="text-xs text-slate-500">
                    {recommendations.analisisRaporNote || 'Nilai mata pelajaran dan rata-rata kumulatif siswa'}
                  </p>
                </div>
              </div>
              <span className="text-xs bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full font-semibold border border-emerald-300">
                {maxSem > 0 ? `${maxSem} Semester Terdata` : 'Rapor Terdata'}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100/80 border-y border-slate-200 text-slate-700 font-bold uppercase">
                    <th className="py-2.5 px-3">Mata Pelajaran</th>
                    <th className="py-2.5 px-2 text-center">Sem 1</th>
                    <th className="py-2.5 px-2 text-center">Sem 2</th>
                    <th className="py-2.5 px-2 text-center">Sem 3</th>
                    <th className="py-2.5 px-2 text-center">Sem 4</th>
                    <th className="py-2.5 px-2 text-center">Sem 5</th>
                    <th className="py-2.5 px-3 text-center bg-emerald-100/60 text-emerald-950">Rata-Rata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-medium">
                  {student.nilaiRapor.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80">
                      <td className="py-2 px-3 font-semibold text-slate-800">{item.subject}</td>
                      <td className="py-2 px-2 text-center font-mono">{item.sem1 !== null && item.sem1 !== undefined ? item.sem1 : '-'}</td>
                      <td className="py-2 px-2 text-center font-mono">{item.sem2 !== null && item.sem2 !== undefined ? item.sem2 : '-'}</td>
                      <td className="py-2 px-2 text-center font-mono">{item.sem3 !== null && item.sem3 !== undefined ? item.sem3 : '-'}</td>
                      <td className="py-2 px-2 text-center font-mono">{item.sem4 !== null && item.sem4 !== undefined ? item.sem4 : '-'}</td>
                      <td className="py-2 px-2 text-center font-mono">{item.sem5 !== null && item.sem5 !== undefined ? item.sem5 : '-'}</td>
                      <td className="py-2 px-3 text-center bg-emerald-50/50">
                        <span className={`font-mono font-bold text-xs px-2 py-0.5 rounded ${item.rataRata ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'text-slate-400'}`}>
                          {item.rataRata !== null && item.rataRata !== undefined ? item.rataRata : '-'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })()}

      {/* Grid Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. GAYA BELAJAR VAK */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Profil Gaya Belajar VAK</h3>
              <p className="text-xs text-slate-500">Modalitas penyerapan informasi utama</p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Visual Bar */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Visual (Penglihatan)</span>
                <span className="font-mono">{gayaBelajar.visual}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all"
                  style={{ width: `${gayaBelajar.visual}%` }}
                />
              </div>
            </div>

            {/* Auditori Bar */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Auditori (Pendengaran)</span>
                <span className="font-mono">{gayaBelajar.auditori}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full rounded-full transition-all"
                  style={{ width: `${gayaBelajar.auditori}%` }}
                />
              </div>
            </div>

            {/* Kinestetik Bar */}
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Kinestetik (Gerak/Praktek)</span>
                <span className="font-mono">{gayaBelajar.kinestetik}%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-600 h-full rounded-full transition-all"
                  style={{ width: `${gayaBelajar.kinestetik}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700 space-y-1">
            <span className="font-bold text-slate-900 block">Rekomendasi Strategi Belajar:</span>
            <p className="leading-relaxed">{recommendations.gayaBelajarStrategy}</p>
          </div>
        </div>

        {/* 2. PROFIL HOLLAND CODE RIASEC */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Minat Karir RIASEC</h3>
              <p className="text-xs text-slate-500">
                Holland Code Dominan: <span className="font-bold text-emerald-600">{riasec.hollandCode}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex justify-between">
              <span>Realistis (R):</span>
              <span className="font-bold font-mono">{riasec.realistis}%</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex justify-between">
              <span>Investigatif (I):</span>
              <span className="font-bold font-mono">{riasec.investigatif}%</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex justify-between">
              <span>Artistik (A):</span>
              <span className="font-bold font-mono">{riasec.artistik}%</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex justify-between">
              <span>Sosial (S):</span>
              <span className="font-bold font-mono">{riasec.sosial}%</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex justify-between">
              <span>Enterprising (E):</span>
              <span className="font-bold font-mono">{riasec.enterprising}%</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex justify-between">
              <span>Konvensional (C):</span>
              <span className="font-bold font-mono">{riasec.konvensional}%</span>
            </div>
          </div>

          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950">
            <p className="leading-relaxed">
              Karakteristik dominan tipe <strong>{riasec.hollandCode}</strong> menunjukkan potensi tinggi pada penyelesaian masalah logis, kreativitas, dan kepemimpinan strategis.
            </p>
          </div>
        </div>
      </div>

      {/* RADAR CHARTS COMPONENT - VISUALISASI DINAMIS PSİKOMETRI & RIASEC */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Visualisasi Radar Chart Psikometri Siswa</h3>
              <p className="text-xs text-slate-500">Pemetaan grafik radar 8 Kecerdasan Majemuk dan Minat Holland RIASEC secara dinamis</p>
            </div>
          </div>
          <span className="text-xs font-bold bg-purple-50 text-purple-700 px-3 py-1 rounded-full border border-purple-200">
            Grafik Radar Dinamis
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 8 Multiple Intelligences Radar */}
          <div className="bg-slate-50/60 p-4 rounded-xl border border-slate-200 flex flex-col items-center">
            <h4 className="text-xs font-bold uppercase tracking-wider text-purple-900 mb-2">
              Radar 8 Kecerdasan Majemuk (Howard Gardner)
            </h4>
            <div className="w-full h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius="70%"
                  data={[
                    { subject: 'Linguistik', score: kecerdasan.linguistik },
                    { subject: 'Logis-Math', score: kecerdasan.logisMatematika },
                    { subject: 'Spasial', score: kecerdasan.spasial },
                    { subject: 'Musikal', score: kecerdasan.musikal },
                    { subject: 'Kinestetik', score: kecerdasan.kinestetik },
                    { subject: 'Interpersonal', score: kecerdasan.interpersonal },
                    { subject: 'Intrapersonal', score: kecerdasan.intrapersonal },
                    { subject: 'Naturalis', score: kecerdasan.naturalis },
                  ]}
                >
                  <PolarGrid stroke="#cbd5e1" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#334155', fontSize: 11, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                  <Radar
                    name="Skor Kecerdasan (%)"
                    dataKey="score"
                    stroke="#8b5cf6"
                    fill="#8b5cf6"
                    fillOpacity={0.45}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white p-2.5 rounded-lg shadow-xl text-xs space-y-1">
                            <p className="font-bold border-b border-slate-700 pb-1">{data.subject}</p>
                            <p className="text-purple-300 font-mono font-bold">Skor: {data.score}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RIASEC Profile Radar */}
          <div className="bg-slate-50/60 p-4 rounded-xl border border-slate-200 flex flex-col items-center">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 mb-2">
              Radar Minat Karir Holland (RIASEC)
            </h4>
            <div className="w-full h-72">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius="70%"
                  data={[
                    { subject: 'Realistis (R)', score: riasec.realistis },
                    { subject: 'Investigatif (I)', score: riasec.investigatif },
                    { subject: 'Artistik (A)', score: riasec.artistik },
                    { subject: 'Sosial (S)', score: riasec.sosial },
                    { subject: 'Enterprising (E)', score: riasec.enterprising },
                    { subject: 'Konvensional (C)', score: riasec.konvensional },
                  ]}
                >
                  <PolarGrid stroke="#cbd5e1" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#334155', fontSize: 11, fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                  <Radar
                    name="Skor RIASEC (%)"
                    dataKey="score"
                    stroke="#059669"
                    fill="#10b981"
                    fillOpacity={0.45}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white p-2.5 rounded-lg shadow-xl text-xs space-y-1">
                            <p className="font-bold border-b border-slate-700 pb-1">{data.subject}</p>
                            <p className="text-emerald-400 font-mono font-bold">Skor: {data.score}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* 3. 8 KECERDASAN MAJEMUK DETAILED BREAKDOWN */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
          <div className="p-2 bg-purple-50 text-purple-600 rounded-xl">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-base">Profil 8 Kecerdasan Majemuk (Howard Gardner)</h3>
            <p className="text-xs text-slate-500">Top 3 Kecerdasan Terkuat: {kecerdasan.topIntelligences.join(', ')}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800 mb-1">
              <span>Linguistik</span>
              <span className="text-purple-600 font-mono">{kecerdasan.linguistik}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: `${kecerdasan.linguistik}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800 mb-1">
              <span>Logis-Matematika</span>
              <span className="text-purple-600 font-mono">{kecerdasan.logisMatematika}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: `${kecerdasan.logisMatematika}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800 mb-1">
              <span>Spasial (Visual)</span>
              <span className="text-purple-600 font-mono">{kecerdasan.spasial}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: `${kecerdasan.spasial}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800 mb-1">
              <span>Musikal</span>
              <span className="text-purple-600 font-mono">{kecerdasan.musikal}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: `${kecerdasan.musikal}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800 mb-1">
              <span>Kinestetik</span>
              <span className="text-purple-600 font-mono">{kecerdasan.kinestetik}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: `${kecerdasan.kinestetik}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800 mb-1">
              <span>Interpersonal</span>
              <span className="text-purple-600 font-mono">{kecerdasan.interpersonal}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: `${kecerdasan.interpersonal}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800 mb-1">
              <span>Intrapersonal</span>
              <span className="text-purple-600 font-mono">{kecerdasan.intrapersonal}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: `${kecerdasan.intrapersonal}%` }} />
            </div>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="flex justify-between font-bold text-slate-800 mb-1">
              <span>Naturalis</span>
              <span className="text-purple-600 font-mono">{kecerdasan.naturalis}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full" style={{ width: `${kecerdasan.naturalis}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* 4. REKOMENDASI MATRIKS KURIKULUM & KARIR */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mapel Pilihan Fase F */}
        <div className="bg-white p-6 rounded-2xl border border-emerald-200 shadow-sm space-y-3">
          <div className="flex items-center space-x-3 pb-3 border-b border-emerald-100">
            <div className="p-2 bg-emerald-50 text-emerald-700 rounded-xl">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-emerald-950 text-base">Mata Pelajaran Pilihan Fase F</h3>
              <p className="text-xs text-slate-500">Kurikulum Merdeka SMA Kelas XI &amp; XII</p>
            </div>
          </div>

          <div className="space-y-2">
            {recommendations.faseFElectives.map((mapel, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 p-2.5 bg-emerald-50/60 rounded-xl border border-emerald-200 text-xs font-semibold text-emerald-950"
              >
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{mapel}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ekstrakurikuler */}
        <div className="bg-white p-6 rounded-2xl border border-amber-200 shadow-sm space-y-3">
          <div className="flex items-center space-x-3 pb-3 border-b border-amber-100">
            <div className="p-2 bg-amber-50 text-amber-700 rounded-xl">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-amber-950 text-base">Rekomendasi Ekstrakurikuler</h3>
              <p className="text-xs text-slate-500">Pengembangan bakat &amp; soft skills sekolah</p>
            </div>
          </div>

          <div className="space-y-2">
            {recommendations.extracurriculars.map((eskul, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 p-2.5 bg-amber-50/60 rounded-xl border border-amber-200 text-xs font-semibold text-amber-950"
              >
                <CheckCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{eskul}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Jurusan Kuliah */}
        <div className="bg-white p-6 rounded-2xl border border-teal-200 shadow-sm space-y-3">
          <div className="flex items-center space-x-3 pb-3 border-b border-teal-100">
            <div className="p-2 bg-teal-50 text-teal-700 rounded-xl">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-teal-950 text-base">Rekomendasi Jurusan Perguruan Tinggi</h3>
              <p className="text-xs text-slate-500">Program Studi PTN / PTS Relevan</p>
            </div>
          </div>

          <div className="space-y-2">
            {recommendations.universityMajors.map((jurusan, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 p-2.5 bg-teal-50/60 rounded-xl border border-teal-200 text-xs font-semibold text-teal-950"
              >
                <CheckCircle className="w-4 h-4 text-teal-600 shrink-0" />
                <span>{jurusan}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Prospek Karir Masa Depan */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center space-x-3 pb-3 border-b border-slate-100">
            <div className="p-2 bg-slate-100 text-slate-700 rounded-xl">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Prospek Karir Masa Depan</h3>
              <p className="text-xs text-slate-500">Profesi &amp; Bidang Pekerjaan Strategis</p>
            </div>
          </div>

          <div className="space-y-2">
            {recommendations.careerPaths.map((karir, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold text-slate-900"
              >
                <CheckCircle className="w-4 h-4 text-slate-600 shrink-0" />
                <span>{karir}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. KESIMPULAN DAN SARAN KOMPREHENSIF */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-emerald-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-emerald-100 pb-4">
          <div>
            <h3 className="text-lg font-extrabold text-emerald-950 flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <span>Kesimpulan &amp; Saran Komprehensif GenZi Academy</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Panduan aksi rinci dan rinci untuk siswa, orang tua, dan guru BK</p>
          </div>
          <span className="text-xs font-bold bg-emerald-100 text-emerald-900 px-3 py-1 rounded-full border border-emerald-300">
            GenZi Academy Verified
          </span>
        </div>

        {/* Sintesis Profil */}
        <div className="bg-amber-50/80 border-l-4 border-amber-600 p-4 rounded-r-2xl">
          <p className="font-bold text-amber-950 text-xs mb-1">A. Sintesis Hasil Pemetaan Siswa:</p>
          <p className="text-amber-900 text-xs sm:text-sm leading-relaxed">
            {recommendations.summaryNote}
          </p>
        </div>

        {/* Grid 4 Pilar Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* Saran Siswa */}
          <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-200 space-y-2">
            <h4 className="font-bold text-emerald-950 text-sm flex items-center space-x-2 border-b border-emerald-200 pb-2">
              <span>1. Strategi Pengembangan Siswa ({student.nama})</span>
            </h4>
            <ul className="space-y-2 text-slate-800">
              {(recommendations.saranSiswa || []).map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-emerald-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Saran Orang Tua */}
          <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-200 space-y-2">
            <h4 className="font-bold text-amber-950 text-sm flex items-center space-x-2 border-b border-amber-200 pb-2">
              <span>2. Pendampingan Orang Tua / Wali</span>
            </h4>
            <ul className="space-y-2 text-slate-800">
              {(recommendations.saranOrangTua || []).map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Saran Guru BK */}
          <div className="p-4 bg-teal-50/50 rounded-2xl border border-teal-200 space-y-2">
            <h4 className="font-bold text-teal-950 text-sm flex items-center space-x-2 border-b border-teal-200 pb-2">
              <span>3. Bimbingan Konseling &amp; Wali Kelas</span>
            </h4>
            <ul className="space-y-2 text-slate-800">
              {(recommendations.saranGuruBK || []).map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-teal-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Roadmap Karir */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm flex items-center space-x-2 border-b border-slate-200 pb-2">
              <span>4. Roadmap Aksi PTN/PTS &amp; Karir</span>
            </h4>
            <ul className="space-y-2 text-slate-800">
              {(recommendations.rencanaAksiKarir || []).map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-slate-600 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
