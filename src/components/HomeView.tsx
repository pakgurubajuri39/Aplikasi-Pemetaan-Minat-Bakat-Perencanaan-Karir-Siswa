import React from 'react';
import {
  Compass,
  Brain,
  Sparkles,
  Award,
  Printer,
  HardDrive,
  CheckCircle,
  ArrowRight,
  BookMarked,
  Users,
  Briefcase,
  Layers,
} from 'lucide-react';
import { LoginCard } from './LoginCard';
import { UserSession } from '../types';

interface HomeViewProps {
  userSession: UserSession;
  onLoginSuccess: (session: UserSession) => void;
  onStartAssessment: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  userSession,
  onLoginSuccess,
  onStartAssessment,
}) => {
  return (
    <div className="space-y-16 py-6 sm:py-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 sm:p-12 lg:p-16 border border-slate-800 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/90 border border-indigo-700/60 text-indigo-300 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>ArahCita &bull; Navigasi Karir &amp; Potensi Siswa</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
              <span className="text-indigo-400">ArahCita</span>: Pemetaan Minat, Bakat &amp; Karir Siswa
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Platform EdTech Bimbingan &amp; Konseling terpadu untuk menganalisis Gaya Belajar (VAK), 8 Kecerdasan Majemuk Howard Gardner, serta Tipe Karir Holland RIASEC guna merekomendasikan Mata Pelajaran Pilihan Fase F Kurikulum Merdeka dan Studi Lanjut secara presisi.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              {userSession.isLoggedIn ? (
                <button
                  onClick={onStartAssessment}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all transform active:scale-95 text-sm sm:text-base"
                >
                  <span>Buka Form Asesmen Siswa</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <a
                  href="#login-section"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-600/30 flex items-center space-x-2 transition-all transform active:scale-95 text-sm sm:text-base"
                >
                  <span>Masuk Administrator / Guru</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              )}

              <a
                href="#fitur-utama"
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-6 py-3.5 rounded-xl font-semibold border border-slate-700 flex items-center space-x-2 transition-colors text-sm sm:text-base"
              >
                <span>Lihat 6 Fitur Utama</span>
              </a>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-xs sm:text-sm text-slate-400">
              <div>
                <p className="text-white font-bold text-lg sm:text-xl">3 Tipe</p>
                <p className="text-slate-400 text-xs">Gaya Belajar VAK</p>
              </div>
              <div>
                <p className="text-white font-bold text-lg sm:text-xl">8 Domain</p>
                <p className="text-slate-400 text-xs">Kecerdasan Majemuk</p>
              </div>
              <div>
                <p className="text-white font-bold text-lg sm:text-xl">Fase F</p>
                <p className="text-slate-400 text-xs">Kurikulum Merdeka</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <LoginCard onLoginSuccess={onLoginSuccess} />
          </div>
        </div>
      </section>

      {/* 6 Fitur Utama Aplikasi */}
      <section id="fitur-utama" className="space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
            Platform EdTech ArahCita
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            6 Ekosistem Fitur Pemetaan ArahCita
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Ekosistem terpadu ArahCita dirancang khusus sesuai standar Bimbingan &amp; Konseling Kurikulum Merdeka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Fitur 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              1. Tes &amp; Pemetaan Gaya Belajar
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Menganalisis profil belajar utama: <strong>Visual</strong>, <strong>Auditori</strong>, dan <strong>Kinestetik</strong> beserta rekomendasi strategi pembelajaran yang paling efektif.
            </p>
          </div>

          {/* Fitur 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              2. 8 Kecerdasan Majemuk
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pemetaan 8 Multiple Intelligences Howard Gardner (Linguistik, Logis-Matematika, Spasial, Musikal, Kinestetik, Interpersonal, Intrapersonal, Naturalis).
            </p>
          </div>

          {/* Fitur 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              3. Analisis Minat Karir RIASEC
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Analisis preferensi lingkungan kerja dengan model Holland Code (Realistis, Investigatif, Artistik, Sosial, Enterprising, Konvensional).
            </p>
          </div>

          {/* Fitur 4 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              4. Matriks Rekomendasi Otomatis
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Rekomendasi otomatis Mata Pelajaran Pilihan Fase F Kurikulum Merdeka, Ekstrakurikuler relevan, serta Jurusan Kuliah &amp; Karir Masa Depan.
            </p>
          </div>

          {/* Fitur 5 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Printer className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              5. Cetak Rapor Pemetaan / PDF
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Format cetak formal A4 siap pakai dengan Kop Sekolah, grafik visual, tabel hasil, serta kolom Tanda Tangan Guru BK / Wali Kelas &amp; Orang Tua.
            </p>
          </div>

          {/* Fitur 6 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4 group-hover:bg-rose-500 group-hover:text-white transition-colors">
              <HardDrive className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">
              6. Storage Lokal Client-Side
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Data tersimpan secara permanen &amp; aman di <code>localStorage</code> browser device guru, tanpa memerlukan database server external.
            </p>
          </div>
        </div>
      </section>

      {/* Panduan Penggunaan Singkat */}
      <section className="bg-slate-50 border border-slate-200 rounded-3xl p-8 sm:p-10 space-y-8">
        <div className="max-w-3xl space-y-2">
          <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest">
            Alur Kerja Guru &amp; Konselor BK
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Panduan Singkat Penggunaan Aplikasi
          </h2>
          <p className="text-sm text-slate-600">
            Langkah mudah melakukan pemetaan peserta didik dari awal hingga pencetakan laporan.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200/80 relative">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center mb-3">
              1
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Login Admin</h4>
            <p className="text-xs text-slate-600">
              Masuk dengan akun administrator atau Guru BK yang terdaftar untuk mengelola pemetaan.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200/80 relative">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center mb-3">
              2
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Input Data &amp; Asesmen</h4>
            <p className="text-xs text-slate-600">
              Isi identitas siswa, nilai unggulan, lalu lengkapi kuesioner Gaya Belajar, Kecerdasan &amp; RIASEC.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200/80 relative">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center mb-3">
              3
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Analisis Matriks</h4>
            <p className="text-xs text-slate-600">
              Sistem memproses rekomendasi otomatis Mapel Fase F, Ekstrakurikuler, dan Jurusan Karir.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200/80 relative">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold text-sm flex items-center justify-center mb-3">
              4
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Cetak &amp; Simpan</h4>
            <p className="text-xs text-slate-600">
              Cetak Rapor Pemetaan PDF A4 atau simpan data ke Riwayat lokal untuk diperbarui kapan saja.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
