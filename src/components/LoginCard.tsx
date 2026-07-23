import React, { useState } from 'react';
import { Lock, User, KeyRound, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';
import { UserSession } from '../types';

interface LoginCardProps {
  onLoginSuccess: (session: UserSession) => void;
}

export const LoginCard: React.FC<LoginCardProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const trimmedUser = username.trim().toLowerCase();
    const trimmedPass = password.trim();

    // Authenticate credentials (supports 'achmad' / 'aulia' and 'admin' credentials)
    if (
      (trimmedUser === 'achmad' && trimmedPass === 'aulia') ||
      (trimmedUser === 'admin' && (trimmedPass === 'aulia' || trimmedPass === 'bajuri39' || trimmedPass === 'bismillah'))
    ) {
      const displayName = trimmedUser === 'achmad' ? 'Achmad (Guru BK)' : 'Admin BK';
      setSuccessMsg(`Login Berhasil! Selamat datang ${displayName}. Mengalihkan ke Dashboard...`);
      const session: UserSession = {
        username: trimmedUser === 'achmad' ? 'achmad' : 'admin',
        role: 'admin',
        isLoggedIn: true,
      };
      setTimeout(() => {
        onLoginSuccess(session);
      }, 600);
    } else {
      setErrorMsg('Username atau password tidak sesuai. Gunakan Username: achmad, Password: aulia');
    }
  };

  return (
    <div id="login-section" className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-8 max-w-md w-full mx-auto relative overflow-hidden">
      {/* Decorative top accent */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-800" />

      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 mb-3 border border-indigo-100">
          <KeyRound className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">Login Administrator / Guru BK</h3>
        <p className="text-xs text-slate-500 mt-1">
          Akses Sistem Pemetaan Minat &amp; Karir Siswa ArahCita
        </p>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Username
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username (contoh: achmad)"
              className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-slate-900 font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Lock className="w-4 h-4" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-slate-900 font-medium"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-200 transition-all transform active:scale-98 flex items-center justify-center space-x-2 text-sm mt-2"
        >
          <KeyRound className="w-4 h-4" />
          <span>Masuk Aplikasi</span>
        </button>
      </form>
    </div>
  );
};
