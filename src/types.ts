export type UserRole = 'admin' | 'guest';

export interface UserSession {
  username: string;
  role: UserRole;
  isLoggedIn: boolean;
}

export type GayaBelajarType = 'Visual' | 'Auditori' | 'Kinestetik';

export interface GayaBelajarScore {
  visual: number;
  auditori: number;
  kinestetik: number;
  dominant: GayaBelajarType;
}

export interface KecerdasanItem {
  id: string;
  name: string;
  description: string;
  score: number; // 0-100
}

export interface MultipleIntelligencesScore {
  linguistik: number;
  logisMatematika: number;
  spasial: number;
  musikal: number;
  kinestetik: number;
  interpersonal: number;
  intrapersonal: number;
  naturalis: number;
  topIntelligences: string[];
}

export interface RIASECScore {
  realistis: number; // R
  investigatif: number; // I
  artistik: number; // A
  sosial: number; // S
  enterprising: number; // E
  konvensional: number; // C
  hollandCode: string; // e.g. "SAE" or "IRS"
}

export interface NilaiRaporSubject {
  subject: string;
  sem1?: number | null;
  sem2?: number | null;
  sem3?: number | null;
  sem4?: number | null;
  sem5?: number | null;
  rataRata?: number | null;
}

export interface StudentIdentity {
  nama: string;
  nisn: string;
  kelas: string;
  sekolah: string;
  nilaiRapor?: NilaiRaporSubject[];
  nilaiUnggulan: string[]; // e.g., ["Matematika", "Informatika", "Bahasa Inggris"]
  harapanOrangTua: string;
  citaCitaSiswa: string;
  catatanGuruBK?: string;
  tanggalAsesmen: string;
}

export interface RecommendationMatrix {
  gayaBelajarStrategy: string;
  faseFElectives: string[]; // Mapel pilihan Fase F Kurikulum Merdeka
  extracurriculars: string[];
  universityMajors: string[];
  careerPaths: string[];
  summaryNote: string;
  analisisRaporNote?: string;
  saranSiswa?: string[];
  saranOrangTua?: string[];
  saranGuruBK?: string[];
  rencanaAksiKarir?: string[];
}

export interface AssessmentRecord {
  id: string;
  student: StudentIdentity;
  gayaBelajar: GayaBelajarScore;
  kecerdasan: MultipleIntelligencesScore;
  riasec: RIASECScore;
  recommendations: RecommendationMatrix;
  createdAt: string;
  updatedAt: string;
}

export interface QuizQuestion {
  id: number;
  category: 'gayaBelajar' | 'kecerdasan' | 'riasec';
  subcategory: string;
  question: string;
  options: {
    label: string;
    type: string; // e.g. 'visual', 'auditori', 'kinestetik', or RIASEC code
    points: number;
  }[];
}
