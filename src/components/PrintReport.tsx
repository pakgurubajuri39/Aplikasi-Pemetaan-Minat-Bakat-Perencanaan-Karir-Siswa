import React from 'react';
import { AssessmentRecord } from '../types';
import { Printer, ArrowLeft } from 'lucide-react';
import { getRiasecCareerRecommendations, getVakStudyStrategies } from '../data/careerAndStudyTips';

interface PrintReportProps {
  record: AssessmentRecord;
  onBack: () => void;
}

export const PrintReport: React.FC<PrintReportProps> = ({ record, onBack }) => {
  const { student, gayaBelajar, kecerdasan, riasec, recommendations } = record;
  const vakTips = getVakStudyStrategies(gayaBelajar.dominant, gayaBelajar);
  const riasecCareers = getRiasecCareerRecommendations(riasec);

  const handleTriggerPrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-4">
      {/* Non-printable Action Controls Header */}
      <div className="flex justify-between items-center bg-slate-900 text-white p-4 rounded-2xl shadow-md print:hidden">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-300 hover:text-white font-semibold text-xs sm:text-sm px-3 py-1.5 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Aplikasi</span>
        </button>

        <button
          onClick={handleTriggerPrint}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-lg flex items-center space-x-2 transition-all transform active:scale-95"
        >
          <Printer className="w-4 h-4" />
          <span>Klik Cetak Rapor / Simpan PDF (A4)</span>
        </button>
      </div>

      {/* FORMAL PRINTABLE REPORT DOCUMENT */}
      <div className="bg-white p-8 sm:p-12 rounded-2xl border border-emerald-300 print:border-none shadow-lg print:shadow-none print:p-0 font-serif text-slate-900 leading-normal">
        {/* KOP LAPORAN RESMI - ARAHCITA EDTECH */}
        <div className="border-b-4 border-double border-indigo-900 pb-4 mb-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <h2 className="text-2xl sm:text-3xl font-black text-indigo-950 uppercase font-sans tracking-wide">
              ARAHCITA EDTECH
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-extrabold font-sans text-slate-800 uppercase tracking-widest mt-1">
            LAPORAN RESMI ASESMEN PEMETAAN GAYA BELAJAR, KECERDASAN &amp; REKOMENDASI KARIR SISWA
          </p>
          <p className="text-[11px] font-sans text-slate-500 mt-0.5">
            Navigasi Bakat &amp; Potensi Peserta Didik &bull; Standard Bimbingan Konseling Kurikulum Merdeka
          </p>
        </div>

        {/* IDENTITAS SISWA */}
        <div className="mb-6 font-sans text-xs">
          <h3 className="font-bold text-sm text-emerald-950 border-b border-emerald-300 pb-1 mb-2 uppercase">
            I. Identitas Peserta Didik
          </h3>
          <table className="w-full text-left border-collapse">
            <tbody>
              <tr>
                <td className="py-1 font-semibold w-36 text-slate-700">Nama Lengkap Siswa</td>
                <td className="py-1 w-4 text-center">:</td>
                <td className="py-1 font-bold text-emerald-950 text-sm">{student.nama}</td>
                <td className="py-1 font-semibold w-28 text-slate-700">NISN</td>
                <td className="py-1 w-4 text-center">:</td>
                <td className="py-1 font-mono font-bold text-slate-900">{student.nisn}</td>
              </tr>
              <tr>
                <td className="py-1 font-semibold text-slate-700">Kelas / Rombel</td>
                <td className="py-1 text-center">:</td>
                <td className="py-1 font-semibold">{student.kelas}</td>
                <td className="py-1 font-semibold text-slate-700">Tanggal Asesmen</td>
                <td className="py-1 text-center">:</td>
                <td className="py-1 font-semibold">{student.tanggalAsesmen}</td>
              </tr>
              <tr>
                <td className="py-1 font-semibold text-slate-700">Asal Sekolah</td>
                <td className="py-1 text-center">:</td>
                <td colSpan={4} className="py-1 font-semibold text-slate-900">
                  {student.sekolah}
                </td>
              </tr>
              <tr>
                <td className="py-1 font-semibold text-slate-700">Mapel Unggulan</td>
                <td className="py-1 text-center">:</td>
                <td colSpan={4} className="py-1 font-medium text-slate-800">
                  {student.nilaiUnggulan.join(', ')}
                </td>
              </tr>
              <tr>
                <td className="py-1 font-semibold text-slate-700">Harapan Orang Tua</td>
                <td className="py-1 text-center">:</td>
                <td colSpan={4} className="py-1 text-slate-800 italic">
                  &ldquo;{student.harapanOrangTua}&rdquo;
                </td>
              </tr>
              <tr>
                <td className="py-1 font-semibold text-slate-700">Cita-Cita Siswa</td>
                <td className="py-1 text-center">:</td>
                <td colSpan={4} className="py-1 text-slate-800 italic">
                  &ldquo;{student.citaCitaSiswa}&rdquo;
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* TABEL NILAI RAPOR SEMESTER 1 - 5 */}
        {student.nilaiRapor && student.nilaiRapor.length > 0 && (
          <div className="mb-6 font-sans text-xs">
            <div className="flex items-center justify-between border-b border-emerald-300 pb-1 mb-2">
              <h3 className="font-bold text-sm text-emerald-950 uppercase">
                II. Rekapitulasi Nilai Rapor (Semester 1 - 5)
              </h3>
              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full border border-emerald-300">
                {recommendations.analisisRaporNote || 'Analisis Rapor Aktif'}
              </span>
            </div>
            <table className="w-full text-left border-collapse border border-emerald-300 text-[11px]">
              <thead>
                <tr className="bg-emerald-900 text-white font-bold">
                  <th className="py-1.5 px-2 border-r border-emerald-800">Mata Pelajaran</th>
                  <th className="py-1.5 px-1 border-r border-emerald-800 text-center w-12">Sem 1</th>
                  <th className="py-1.5 px-1 border-r border-emerald-800 text-center w-12">Sem 2</th>
                  <th className="py-1.5 px-1 border-r border-emerald-800 text-center w-12">Sem 3</th>
                  <th className="py-1.5 px-1 border-r border-emerald-800 text-center w-12">Sem 4</th>
                  <th className="py-1.5 px-1 border-r border-emerald-800 text-center w-12">Sem 5</th>
                  <th className="py-1.5 px-2 text-center w-16 bg-emerald-950 text-amber-300 font-extrabold">Rata-Rata</th>
                </tr>
              </thead>
              <tbody>
                {student.nilaiRapor.map((nr, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-emerald-50/40 border-b border-emerald-200' : 'bg-white border-b border-emerald-200'}>
                    <td className="py-1 px-2 border-r border-emerald-200 font-semibold text-slate-800">{nr.subject}</td>
                    <td className="py-1 px-1 border-r border-emerald-200 text-center font-mono">{nr.sem1 !== null && nr.sem1 !== undefined ? nr.sem1 : '-'}</td>
                    <td className="py-1 px-1 border-r border-emerald-200 text-center font-mono">{nr.sem2 !== null && nr.sem2 !== undefined ? nr.sem2 : '-'}</td>
                    <td className="py-1 px-1 border-r border-emerald-200 text-center font-mono">{nr.sem3 !== null && nr.sem3 !== undefined ? nr.sem3 : '-'}</td>
                    <td className="py-1 px-1 border-r border-emerald-200 text-center font-mono">{nr.sem4 !== null && nr.sem4 !== undefined ? nr.sem4 : '-'}</td>
                    <td className="py-1 px-1 border-r border-emerald-200 text-center font-mono">{nr.sem5 !== null && nr.sem5 !== undefined ? nr.sem5 : '-'}</td>
                    <td className="py-1 px-2 text-center font-mono font-bold text-emerald-950 bg-emerald-100/80">{nr.rataRata !== null && nr.rataRata !== undefined ? nr.rataRata : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* HASIL PEMETAAN PSİKOLOGI & BELAJAR */}
        <div className="mb-6 font-sans text-xs">
          <h3 className="font-bold text-sm text-emerald-950 border-b border-emerald-300 pb-1 mb-2 uppercase">
            {student.nilaiRapor && student.nilaiRapor.length > 0 ? 'III. Hasil Pemetaan Profil Psikologis & Gaya Belajar' : 'II. Hasil Pemetaan Profil Psikologis & Gaya Belajar'}
          </h3>

          <div className="grid grid-cols-2 gap-4 mb-3">
            {/* Gaya Belajar Table */}
            <div className="border border-emerald-300 rounded-lg p-3 bg-emerald-50/30">
              <p className="font-bold text-emerald-950 mb-1">A. Gaya Belajar Dominan: <span className="text-emerald-800 font-extrabold uppercase">{gayaBelajar.dominant}</span></p>
              <ul className="text-[11px] space-y-0.5 text-slate-700">
                <li>&bull; Visual: <strong>{gayaBelajar.visual}%</strong></li>
                <li>&bull; Auditori: <strong>{gayaBelajar.auditori}%</strong></li>
                <li>&bull; Kinestetik: <strong>{gayaBelajar.kinestetik}%</strong></li>
              </ul>
              <p className="text-[10px] text-slate-700 mt-2 border-t border-emerald-200 pt-1">
                <strong>Strategi:</strong> {recommendations.gayaBelajarStrategy}
              </p>
            </div>

            {/* RIASEC Table */}
            <div className="border border-amber-300 rounded-lg p-3 bg-amber-50/30">
              <p className="font-bold text-amber-950 mb-1">B. Tipe Karir Holland (RIASEC): <span className="text-amber-800 font-extrabold">{riasec.hollandCode}</span></p>
              <div className="grid grid-cols-2 gap-x-2 text-[11px] text-slate-700">
                <span>R (Realistis): {riasec.realistis}%</span>
                <span>I (Investigatif): {riasec.investigatif}%</span>
                <span>A (Artistik): {riasec.artistik}%</span>
                <span>S (Sosial): {riasec.sosial}%</span>
                <span>E (Enterprising): {riasec.enterprising}%</span>
                <span>C (Konvensional): {riasec.konvensional}%</span>
              </div>
            </div>
          </div>

          {/* 8 Kecerdasan Majemuk */}
          <div className="border border-teal-300 rounded-lg p-3 bg-teal-50/20">
            <p className="font-bold text-teal-950 mb-1.5">C. Profil 8 Kecerdasan Majemuk (Howard Gardner)</p>
            <div className="grid grid-cols-4 gap-2 text-[11px] text-slate-800">
              <div className="border border-teal-200 bg-white p-1.5 rounded text-center shadow-xs">
                <span className="block font-semibold text-slate-700">Linguistik</span>
                <span className="font-bold font-mono text-emerald-900">{kecerdasan.linguistik}%</span>
              </div>
              <div className="border border-teal-200 bg-white p-1.5 rounded text-center shadow-xs">
                <span className="block font-semibold text-slate-700">Logis-Math</span>
                <span className="font-bold font-mono text-emerald-900">{kecerdasan.logisMatematika}%</span>
              </div>
              <div className="border border-teal-200 bg-white p-1.5 rounded text-center shadow-xs">
                <span className="block font-semibold text-slate-700">Spasial</span>
                <span className="font-bold font-mono text-emerald-900">{kecerdasan.spasial}%</span>
              </div>
              <div className="border border-teal-200 bg-white p-1.5 rounded text-center shadow-xs">
                <span className="block font-semibold text-slate-700">Musikal</span>
                <span className="font-bold font-mono text-emerald-900">{kecerdasan.musikal}%</span>
              </div>
              <div className="border border-teal-200 bg-white p-1.5 rounded text-center shadow-xs">
                <span className="block font-semibold text-slate-700">Kinestetik</span>
                <span className="font-bold font-mono text-emerald-900">{kecerdasan.kinestetik}%</span>
              </div>
              <div className="border border-teal-200 bg-white p-1.5 rounded text-center shadow-xs">
                <span className="block font-semibold text-slate-700">Interpersonal</span>
                <span className="font-bold font-mono text-emerald-900">{kecerdasan.interpersonal}%</span>
              </div>
              <div className="border border-teal-200 bg-white p-1.5 rounded text-center shadow-xs">
                <span className="block font-semibold text-slate-700">Intrapersonal</span>
                <span className="font-bold font-mono text-emerald-900">{kecerdasan.intrapersonal}%</span>
              </div>
              <div className="border border-teal-200 bg-white p-1.5 rounded text-center shadow-xs">
                <span className="block font-semibold text-slate-700">Naturalis</span>
                <span className="font-bold font-mono text-emerald-900">{kecerdasan.naturalis}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* MATRIKS REKOMENDASI KURIKULUM & KARIR */}
        <div className="mb-6 font-sans text-xs">
          <h3 className="font-bold text-sm text-emerald-950 border-b border-emerald-300 pb-1 mb-2 uppercase">
            {student.nilaiRapor && student.nilaiRapor.length > 0 ? 'IV. Matriks Rekomendasi Kurikulum Merdeka & Karir' : 'III. Matriks Rekomendasi Kurikulum Merdeka & Karir'}
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div className="border border-emerald-300 rounded-lg p-3 bg-emerald-50/30">
              <p className="font-bold text-emerald-950 mb-1">Mata Pelajaran Pilihan Fase F (SMA Kelas XI/XII):</p>
              <ol className="list-decimal list-inside space-y-0.5 font-semibold text-emerald-900">
                {recommendations.faseFElectives.map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ol>
            </div>

            <div className="border border-amber-300 rounded-lg p-3 bg-amber-50/30">
              <p className="font-bold text-amber-950 mb-1">Rekomendasi Ekstrakurikuler Sekolah:</p>
              <ul className="list-disc list-inside space-y-0.5 font-semibold text-amber-900">
                {recommendations.extracurriculars.map((e, idx) => (
                  <li key={idx}>{e}</li>
                ))}
              </ul>
            </div>

            <div className="border border-teal-300 rounded-lg p-3 bg-teal-50/30">
              <p className="font-bold text-teal-950 mb-1">Rekomendasi Jurusan Perguruan Tinggi:</p>
              <ul className="list-disc list-inside space-y-0.5 font-semibold text-teal-900">
                {recommendations.universityMajors.map((j, idx) => (
                  <li key={idx}>{j}</li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-300 rounded-lg p-3 bg-slate-50 col-span-2">
              <p className="font-bold text-slate-900 mb-1">Rekomendasi Profesi Karir Berbasis RIASEC ({riasec.hollandCode}):</p>
              <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-slate-800">
                {riasecCareers.map((c, idx) => (
                  <div key={idx} className="bg-white p-2 border border-slate-200 rounded">
                    <span className="font-bold text-emerald-900 block">{c.title} ({c.matchScore}% Match)</span>
                    <span className="text-[10px] text-slate-600 block">{c.description}</span>
                    <span className="text-[10px] text-emerald-700 font-semibold mt-0.5 block">Jurusan: {c.recommendedMajors.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* KESIMPULAN & SARAN KOMPREHENSIF (MENGGANTIKAN TANDA TANGAN FORMAL) */}
        <div className="mt-6 pt-4 border-t-2 border-emerald-800 font-sans text-xs space-y-4">
          <div className="bg-emerald-900 text-white p-3 rounded-lg shadow-xs">
            <h3 className="font-extrabold text-sm uppercase text-amber-300 tracking-wide">
              {student.nilaiRapor && student.nilaiRapor.length > 0 ? 'V. Kesimpulan & Saran Komprehensif GenZi Academy' : 'IV. Kesimpulan & Saran Komprehensif GenZi Academy'}
            </h3>
            <p className="text-[11px] text-emerald-100 mt-1 leading-relaxed">
              Analisis holistik terintegrasi antara nilai akademis rapor, gaya belajar, kecerdasan majemuk, dan orientasi karir.
            </p>
          </div>

          {/* Sintesis Profil Siswa */}
          <div className="bg-amber-50/80 border-l-4 border-amber-600 p-3 rounded-r-lg">
            <p className="font-bold text-amber-950 text-xs mb-1">A. Sintesis Hasil Asesmen:</p>
            <p className="text-amber-900 text-[11px] leading-relaxed">
              {recommendations.summaryNote}
            </p>
          </div>

          {/* 4 Pilar Saran Rekomendasi Detail */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* 1. Saran untuk Siswa */}
            <div className="border border-emerald-300 rounded-lg p-3 bg-emerald-50/40">
              <h4 className="font-bold text-emerald-950 text-xs mb-2 border-b border-emerald-200 pb-1">
                1. Saran Strategi Pengembangan Siswa ({student.nama})
              </h4>
              <ul className="space-y-1.5 text-[11px] text-slate-800">
                {(recommendations.saranSiswa || []).map((s, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-emerald-700 font-bold mr-1.5">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 2. Saran untuk Orang Tua */}
            <div className="border border-amber-300 rounded-lg p-3 bg-amber-50/40">
              <h4 className="font-bold text-amber-950 text-xs mb-2 border-b border-amber-200 pb-1">
                2. Panduan Pendampingan Orang Tua / Wali
              </h4>
              <ul className="space-y-1.5 text-[11px] text-slate-800">
                {(recommendations.saranOrangTua || []).map((s, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-amber-700 font-bold mr-1.5">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. Bimbingan Konseling / Sekolah */}
            <div className="border border-teal-300 rounded-lg p-3 bg-teal-50/40">
              <h4 className="font-bold text-teal-950 text-xs mb-2 border-b border-teal-200 pb-1">
                3. Rekomendasi Bimbingan Konseling &amp; Sekolah
              </h4>
              <ul className="space-y-1.5 text-[11px] text-slate-800">
                {(recommendations.saranGuruBK || []).map((s, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-teal-700 font-bold mr-1.5">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Roadmap Karir */}
            <div className="border border-slate-300 rounded-lg p-3 bg-slate-50">
              <h4 className="font-bold text-slate-900 text-xs mb-2 border-b border-slate-200 pb-1">
                4. Roadmap Tahapan Aksi Perguruan Tinggi &amp; Karir
              </h4>
              <ul className="space-y-1.5 text-[11px] text-slate-800">
                {(recommendations.rencanaAksiKarir || []).map((s, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-slate-700 font-bold mr-1.5">•</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* MANDATORY FOOTER IN PRINT REPORT */}
        <div className="mt-8 pt-3 border-t border-emerald-300 text-center font-sans">
          <p className="text-xs font-bold text-emerald-950">GenZi Academy - Laporan Pemetaan Potensi Siswa</p>
          <p className="text-[10px] text-slate-500">Dokumen Asesmen Resmi &bull; Kurikulum Merdeka Fase F &bull; @copyright Pak GuruAI</p>
        </div>
      </div>
    </div>
  );
};
