import React from 'react';
import { Compass, BookOpen, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-12 py-8 print:py-4 print:bg-white print:text-slate-900 print:border-t-2 print:border-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 print:hidden">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-3">
              <div className="bg-gradient-to-tr from-indigo-500 to-purple-600 text-white p-2 rounded-xl shadow-md">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">
                Arah<span className="text-indigo-400">Cita</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              ArahCita adalah sistem navigasi bakat &amp; perencanaan karir berbasis Kurikulum Merdeka untuk membimbing masa depan peserta didik secara presisi dan terukur.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Metode Asesmen</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <span>Gaya Belajar VAK</span>
              </li>
              <li className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
                <span>8 Kecerdasan Majemuk</span>
              </li>
              <li className="flex items-center space-x-2">
                <Heart className="w-4 h-4 text-indigo-400" />
                <span>Holland Code (RIASEC)</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Informasi</h4>
            <p className="text-sm text-slate-400 mb-2">
              Pengembangan media bimbingan konseling EdTech terpadu.
            </p>
            <span className="inline-block px-2.5 py-1 text-xs font-medium bg-indigo-950 text-indigo-300 rounded-full border border-indigo-800">
              Fase F Kurikulum Merdeka
            </span>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 print:border-t print:border-slate-300 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left text-sm font-medium">
          <p className="text-slate-400 print:text-slate-900 font-bold tracking-wide">
            &copy; {new Date().getFullYear()} ArahCita EdTech &bull; Pak GuruAI
          </p>
          <p className="text-slate-500 text-xs mt-2 sm:mt-0 print:hidden">
            Versi 2.0 Client-Side Storage &bull; Siap Cetak Rapor Pemetaan
          </p>
        </div>
      </div>
    </footer>
  );
};
