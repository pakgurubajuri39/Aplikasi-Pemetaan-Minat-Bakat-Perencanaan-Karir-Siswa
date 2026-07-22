import React from 'react';
import { Compass, UserCheck, LogOut, LogIn, FileText, PlusCircle, History, Home } from 'lucide-react';
import { UserSession } from '../types';

interface NavbarProps {
  userSession: UserSession;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  onLoginClick: () => void;
  hasActiveRecord: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  userSession,
  activeTab,
  setActiveTab,
  onLogout,
  onLoginClick,
  hasActiveRecord,
}) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-md print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="bg-gradient-to-tr from-indigo-500 via-purple-600 to-pink-500 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-900/50 group-hover:scale-105 transition-all">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-black text-xl sm:text-2xl tracking-tight text-white block leading-tight font-sans">
                  Arah<span className="text-indigo-400">Cita</span>
                </span>
                <span className="text-[10px] font-extrabold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 px-1.5 py-0.5 rounded uppercase tracking-wider">
                  EdTech
                </span>
              </div>
              <span className="text-[10px] font-medium text-slate-400 block tracking-wider uppercase">
                Navigasi Karir &amp; Potensi Siswa
              </span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'home'
                  ? 'bg-slate-800 text-indigo-400 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Beranda</span>
            </button>

            {userSession.isLoggedIn && (
              <>
                <button
                  onClick={() => setActiveTab('form')}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'form' || activeTab === 'result'
                      ? 'bg-slate-800 text-indigo-400 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Asesmen Baru</span>
                </button>

                <button
                  onClick={() => setActiveTab('history')}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === 'history'
                      ? 'bg-slate-800 text-indigo-400 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <History className="w-4 h-4" />
                  <span>Riwayat Siswa</span>
                </button>

                {hasActiveRecord && (
                  <button
                    onClick={() => setActiveTab('print')}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === 'print'
                        ? 'bg-indigo-600 text-white font-semibold'
                        : 'bg-indigo-900/50 text-indigo-300 hover:bg-indigo-800 hover:text-white border border-indigo-700/50'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Rapor Cetak</span>
                  </button>
                )}
              </>
            )}
          </nav>

          {/* User Status / Action Button */}
          <div className="flex items-center space-x-3">
            {userSession.isLoggedIn ? (
              <div className="flex items-center space-x-3 bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700">
                <div className="flex items-center space-x-2 text-xs text-slate-300">
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span className="hidden sm:inline font-semibold">Admin Guru BK</span>
                </div>
                <button
                  onClick={onLogout}
                  title="Logout Sesi"
                  className="flex items-center space-x-1 text-xs bg-rose-500/20 text-rose-300 hover:bg-rose-600 hover:text-white px-2 py-1 rounded transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md transition-all transform active:scale-95"
              >
                <LogIn className="w-4 h-4" />
                <span>Login Admin</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="md:hidden flex items-center justify-around py-2 border-t border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3 py-1.5 rounded ${activeTab === 'home' ? 'text-indigo-400 font-bold bg-slate-800' : 'text-slate-400'}`}
          >
            Beranda
          </button>
          {userSession.isLoggedIn && (
            <>
              <button
                onClick={() => setActiveTab('form')}
                className={`px-3 py-1.5 rounded ${activeTab === 'form' ? 'text-indigo-400 font-bold bg-slate-800' : 'text-slate-400'}`}
              >
                Asesmen
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-3 py-1.5 rounded ${activeTab === 'history' ? 'text-indigo-400 font-bold bg-slate-800' : 'text-slate-400'}`}
              >
                Riwayat
              </button>
              {hasActiveRecord && (
                <button
                  onClick={() => setActiveTab('print')}
                  className={`px-3 py-1.5 rounded ${activeTab === 'print' ? 'text-indigo-400 font-bold bg-slate-800' : 'text-slate-400'}`}
                >
                  Cetak
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
};
