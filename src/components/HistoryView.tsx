import React, { useState } from 'react';
import {
  Search,
  Filter,
  Eye,
  Printer,
  Edit,
  Trash2,
  PlusCircle,
  RefreshCw,
  UserCheck,
  BarChart2,
  Users,
  Award,
  PieChart,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { AssessmentRecord } from '../types';

interface HistoryViewProps {
  records: AssessmentRecord[];
  onSelectRecord: (record: AssessmentRecord) => void;
  onPrintRecord: (record: AssessmentRecord) => void;
  onEditRecord: (record: AssessmentRecord) => void;
  onDeleteRecord: (id: string) => void;
  onLoadSampleData: () => void;
  onClearAllRecords: () => void;
  onNewAssessment: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  records,
  onSelectRecord,
  onPrintRecord,
  onEditRecord,
  onDeleteRecord,
  onLoadSampleData,
  onClearAllRecords,
  onNewAssessment,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState<string>('all');

  // Extract unique classes for filter
  const classList = Array.from(new Set(records.map((r) => r.student.kelas))).filter(Boolean);

  // Filter logic
  const filteredRecords = records.filter((rec) => {
    const matchesSearch =
      rec.student.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rec.student.nisn.includes(searchTerm);
    const matchesClass = selectedClass === 'all' || rec.student.kelas === selectedClass;
    return matchesSearch && matchesClass;
  });

  // Calculate Average RIASEC Distribution for Summary Dashboard
  const riasecColors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#64748b'];

  const calculateAverageRiasec = () => {
    if (records.length === 0) return [];
    const totals = {
      realistis: 0,
      investigatif: 0,
      artistik: 0,
      sosial: 0,
      enterprising: 0,
      konvensional: 0,
    };

    records.forEach((rec) => {
      totals.realistis += rec.riasec.realistis || 0;
      totals.investigatif += rec.riasec.investigatif || 0;
      totals.artistik += rec.riasec.artistik || 0;
      totals.sosial += rec.riasec.sosial || 0;
      totals.enterprising += rec.riasec.enterprising || 0;
      totals.konvensional += rec.riasec.konvensional || 0;
    });

    const count = records.length;
    return [
      { name: 'Realistis (R)', code: 'R', avgScore: Number((totals.realistis / count).toFixed(1)), fill: riasecColors[0] },
      { name: 'Investigatif (I)', code: 'I', avgScore: Number((totals.investigatif / count).toFixed(1)), fill: riasecColors[1] },
      { name: 'Artistik (A)', code: 'A', avgScore: Number((totals.artistik / count).toFixed(1)), fill: riasecColors[2] },
      { name: 'Sosial (S)', code: 'S', avgScore: Number((totals.sosial / count).toFixed(1)), fill: riasecColors[3] },
      { name: 'Enterprising (E)', code: 'E', avgScore: Number((totals.enterprising / count).toFixed(1)), fill: riasecColors[4] },
      { name: 'Konvensional (C)', code: 'C', avgScore: Number((totals.konvensional / count).toFixed(1)), fill: riasecColors[5] },
    ];
  };

  const avgRiasecData = calculateAverageRiasec();

  // Find highest average RIASEC dimension in population
  const highestRiasecCategory = avgRiasecData.length > 0
    ? [...avgRiasecData].sort((a, b) => b.avgScore - a.avgScore)[0]
    : null;

  // Calculate most frequent VAK learning style
  const vakCounts = records.reduce((acc, rec) => {
    const dom = rec.gayaBelajar.dominant;
    acc[dom] = (acc[dom] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const dominantVAK = Object.entries(vakCounts).sort(
    (a, b) => (b[1] as number) - (a[1] as number)
  )[0];

  return (
    <div className="space-y-6 max-w-6xl mx-auto py-4">
      {/* Header & Controls */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Riwayat Analisis Pemetaan Siswa
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Data tersimpan secara permanen di browser <code>localStorage</code> device guru.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={onNewAssessment}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-md shadow-indigo-200 flex items-center space-x-1.5 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Input Asesmen Baru</span>
            </button>

            {records.length === 0 && (
              <button
                onClick={onLoadSampleData}
                className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold px-3.5 py-2.5 rounded-xl border border-slate-300 flex items-center space-x-1.5 transition-colors"
              >
                <RefreshCw className="w-4 h-4 text-indigo-600" />
                <span>Muat Data Sampel</span>
              </button>
            )}
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari berdasarkan nama siswa atau NISN..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 text-slate-900 font-medium"
            />
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Filter className="w-4 h-4" />
            </div>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 text-slate-900 font-medium"
            >
              <option value="all">Semua Kelas ({records.length})</option>
              {classList.map((c) => (
                <option key={c} value={c}>
                  Kelas {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* SUMMARY DASHBOARD WITH RIASEC BAR CHART */}
      {records.length > 0 && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
                <BarChart2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900 text-base">
                  Dashboard Analisis Komparatif Populasi Siswa
                </h3>
                <p className="text-xs text-slate-500">
                  Rata-rata profil minat Holland RIASEC &amp; statistik populasi ({records.length} Siswa)
                </p>
              </div>
            </div>
            <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200 self-start sm:self-auto">
              Statistik Agregat
            </span>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center space-x-3">
              <div className="p-2.5 bg-blue-100 text-blue-700 rounded-lg">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Total Siswa Terdata</span>
                <span className="text-xl font-black text-slate-900">{records.length} Siswa</span>
              </div>
            </div>

            <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-200 flex items-center space-x-3">
              <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-lg">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Minat RIASEC Dominan</span>
                <span className="text-base font-bold text-emerald-950">
                  {highestRiasecCategory ? `${highestRiasecCategory.name} (${highestRiasecCategory.avgScore}%)` : '-'}
                </span>
              </div>
            </div>

            <div className="p-4 bg-amber-50/60 rounded-xl border border-amber-200 flex items-center space-x-3">
              <div className="p-2.5 bg-amber-100 text-amber-700 rounded-lg">
                <PieChart className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-500 block">Gaya Belajar Populasi</span>
                <span className="text-base font-bold text-amber-950">
                  {dominantVAK ? `${dominantVAK[0]} (${dominantVAK[1]} siswa)` : '-'}
                </span>
              </div>
            </div>
          </div>

          {/* RIASEC Average Bar Chart */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Rata-Rata Distribusi Skor Holland (RIASEC) Populasi (%)
              </h4>
              <span className="text-[11px] text-slate-400">Skala 0 - 100%</span>
            </div>

            <div className="h-64 w-full bg-slate-50/50 p-2 sm:p-4 rounded-xl border border-slate-200">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={avgRiasecData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11, fill: '#475569', fontWeight: 600 }}
                    interval={0}
                  />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 text-white p-2.5 rounded-lg shadow-xl text-xs space-y-1">
                            <p className="font-bold border-b border-slate-700 pb-1">{data.name}</p>
                            <p className="text-emerald-400 font-mono font-bold">Rata-Rata Skor: {data.avgScore}%</p>
                            <p className="text-slate-400 text-[10px]">Agregat dari {records.length} data siswa</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="avgScore" radius={[8, 8, 0, 0]} barSize={36}>
                    {avgRiasecData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Table Container */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        {filteredRecords.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 text-slate-400">
              <UserCheck className="w-6 h-6" />
            </div>
            <p className="text-slate-600 text-sm font-medium">
              {records.length === 0
                ? 'Belum ada data riwayat pemetaan siswa.'
                : 'Tidak ditemukan data siswa yang sesuai dengan kata kunci pencarian.'}
            </p>
            {records.length === 0 && (
              <button
                onClick={onLoadSampleData}
                className="bg-indigo-600 text-white font-bold text-xs px-4 py-2 rounded-xl hover:bg-indigo-500 inline-flex items-center space-x-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Muat 2 Data Sampel Pengujian</span>
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3.5 px-4">Nama Siswa / NISN</th>
                  <th className="py-3.5 px-4">Kelas</th>
                  <th className="py-3.5 px-4">Gaya Belajar</th>
                  <th className="py-3.5 px-4">Holland Code</th>
                  <th className="py-3.5 px-4">Tanggal Asesmen</th>
                  <th className="py-3.5 px-4 text-right">Aksi Manajemen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {filteredRecords.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-slate-900">{rec.student.nama}</p>
                      <p className="text-[11px] text-slate-400 font-mono">NISN: {rec.student.nisn}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="bg-slate-100 text-slate-700 font-semibold px-2.5 py-1 rounded-lg border border-slate-200 text-xs">
                        {rec.student.kelas}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded text-xs">
                        {rec.gayaBelajar.dominant}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="bg-emerald-50 text-emerald-700 font-extrabold font-mono px-2 py-0.5 rounded text-xs">
                        {rec.riasec.hollandCode}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-500 text-xs">
                      {rec.student.tanggalAsesmen}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end space-x-1">
                        <button
                          onClick={() => onSelectRecord(rec)}
                          title="Lihat & Panggil Data Matriks"
                          className="p-1.5 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onPrintRecord(rec)}
                          title="Cetak Rapor Pemetaan A4"
                          className="p-1.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white rounded-lg transition-colors"
                        >
                          <Printer className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onEditRecord(rec)}
                          title="Edit Form Siswa"
                          className="p-1.5 bg-amber-50 hover:bg-amber-600 text-amber-600 hover:text-white rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => onDeleteRecord(rec.id)}
                          title="Hapus Data"
                          className="p-1.5 bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      {records.length > 0 && (
        <div className="flex justify-between items-center text-xs text-slate-500 pt-2">
          <span>Total {records.length} data siswa tersimpan di device.</span>
          <button
            onClick={() => {
              if (confirm('Apakah Anda yakin ingin menghapus SELURUH riwayat data siswa dari localStorage?')) {
                onClearAllRecords();
              }
            }}
            className="text-rose-600 hover:text-rose-700 font-semibold underline"
          >
            Hapus Seluruh Riwayat Data
          </button>
        </div>
      )}
    </div>
  );
};

