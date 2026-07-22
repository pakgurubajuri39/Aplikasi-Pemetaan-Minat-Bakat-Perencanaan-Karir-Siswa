import React, { useState, useEffect } from 'react';
import { UserSession, AssessmentRecord } from './types';
import { INITIAL_SAMPLE_RECORDS } from './data/sampleData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { AssessmentForm } from './components/AssessmentForm';
import { AnalysisResult } from './components/AnalysisResult';
import { HistoryView } from './components/HistoryView';
import { PrintReport } from './components/PrintReport';

const STORAGE_KEY_SESSION = 'edtech_user_session_v2';
const STORAGE_KEY_HISTORY = 'edtech_pemetaan_history_v2';

export default function App() {
  // Session State
  const [userSession, setUserSession] = useState<UserSession>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SESSION);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse session from localStorage', e);
    }
    return { username: '', role: 'guest', isLoggedIn: false };
  });

  // History Records State
  const [records, setRecords] = useState<AssessmentRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HISTORY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to parse history from localStorage', e);
    }
    return INITIAL_SAMPLE_RECORDS;
  });

  // Active View State: 'home' | 'form' | 'result' | 'history' | 'print'
  const [activeTab, setActiveTab] = useState<string>('home');

  // Currently Focused Record for Result or Print
  const [activeRecord, setActiveRecord] = useState<AssessmentRecord | null>(null);

  // Edit State
  const [editingRecord, setEditingRecord] = useState<AssessmentRecord | null>(null);

  // Sync session to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(userSession));
    } catch (e) {
      console.error('Error saving session', e);
    }
  }, [userSession]);

  // Sync records to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(records));
    } catch (e) {
      console.error('Error saving records', e);
    }
  }, [records]);

  // Login handler
  const handleLoginSuccess = (session: UserSession) => {
    setUserSession(session);
    setActiveTab('form');
  };

  // Logout handler
  const handleLogout = () => {
    setUserSession({ username: '', role: 'guest', isLoggedIn: false });
    setActiveTab('home');
  };

  // Save new or edited record
  const handleSaveRecord = (newRecord: AssessmentRecord) => {
    setRecords((prev) => {
      const existingIdx = prev.findIndex((r) => r.id === newRecord.id);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = newRecord;
        return updated;
      }
      return [newRecord, ...prev];
    });

    setActiveRecord(newRecord);
    setEditingRecord(null);
    setActiveTab('result');
  };

  // Delete single record
  const handleDeleteRecord = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus data siswa ini?')) {
      setRecords((prev) => prev.filter((r) => r.id !== id));
      if (activeRecord?.id === id) {
        setActiveRecord(null);
      }
    }
  };

  // Load sample data
  const handleLoadSampleData = () => {
    setRecords(INITIAL_SAMPLE_RECORDS);
  };

  // Clear all records
  const handleClearAllRecords = () => {
    setRecords([]);
    setActiveRecord(null);
  };

  // Select record to view result
  const handleSelectRecord = (record: AssessmentRecord) => {
    setActiveRecord(record);
    setActiveTab('result');
  };

  // Select record to print
  const handlePrintRecord = (record: AssessmentRecord) => {
    setActiveRecord(record);
    setActiveTab('print');
  };

  // Select record to edit
  const handleEditRecord = (record: AssessmentRecord) => {
    setEditingRecord(record);
    setActiveTab('form');
  };

  // New assessment trigger
  const handleStartNewAssessment = () => {
    setEditingRecord(null);
    setActiveTab('form');
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Navigation Header */}
      <Navbar
        userSession={userSession}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
        onLoginClick={() => {
          setActiveTab('home');
          setTimeout(() => {
            document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
        hasActiveRecord={!!activeRecord}
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'home' && (
          <HomeView
            userSession={userSession}
            onLoginSuccess={handleLoginSuccess}
            onStartAssessment={handleStartNewAssessment}
          />
        )}

        {activeTab === 'form' && (
          <AssessmentForm
            initialRecord={editingRecord}
            onSaveRecord={handleSaveRecord}
            onCancel={() => {
              setEditingRecord(null);
              if (records.length > 0) setActiveTab('history');
              else setActiveTab('home');
            }}
          />
        )}

        {activeTab === 'result' && activeRecord && (
          <AnalysisResult
            record={activeRecord}
            onPrint={() => setActiveTab('print')}
            onEdit={() => {
              setEditingRecord(activeRecord);
              setActiveTab('form');
            }}
            onBackToHistory={() => setActiveTab('history')}
          />
        )}

        {activeTab === 'history' && (
          <HistoryView
            records={records}
            onSelectRecord={handleSelectRecord}
            onPrintRecord={handlePrintRecord}
            onEditRecord={handleEditRecord}
            onDeleteRecord={handleDeleteRecord}
            onLoadSampleData={handleLoadSampleData}
            onClearAllRecords={handleClearAllRecords}
            onNewAssessment={handleStartNewAssessment}
          />
        )}

        {activeTab === 'print' && activeRecord && (
          <PrintReport
            record={activeRecord}
            onBack={() => setActiveTab('result')}
          />
        )}
      </main>

      {/* Universal Footer */}
      <Footer />
    </div>
  );
}
