
import React, { useState, useEffect } from 'react';
import { User, UserRole, InspectionRecord } from './types';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import InspectionForm from './components/InspectionForm';
import History from './components/History';
import { Layout, ClipboardCheck, History as HistoryIcon, LogOut, LayoutDashboard } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'dashboard' | 'new-inspection' | 'history'>('dashboard');

  useEffect(() => {
    const savedUser = localStorage.getItem('logicheck_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('logicheck_user', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('logicheck_user');
    setView('dashboard');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar / Navigation */}
      <nav className="w-full md:w-64 bg-slate-900 text-white flex flex-col p-4 space-y-8 sticky top-0 h-auto md:h-screen z-20">
        <div className="flex items-center space-x-2 px-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Layout className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">LogiCheck</span>
        </div>

        <div className="flex-1 space-y-1">
          <button
            onClick={() => setView('dashboard')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${view === 'dashboard' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Panel Principal</span>
          </button>
          
          <button
            onClick={() => setView('new-inspection')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${view === 'new-inspection' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <ClipboardCheck className="w-5 h-5" />
            <span className="font-medium">Nueva Inspección</span>
          </button>

          <button
            onClick={() => setView('history')}
            className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors ${view === 'history' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
          >
            <HistoryIcon className="w-5 h-5" />
            <span className="font-medium">Historial</span>
          </button>
        </div>

        <div className="border-t border-slate-800 pt-4 mt-auto">
          <div className="px-3 py-2 flex flex-col">
            <span className="text-sm font-semibold text-white truncate">{user.name}</span>
            <span className="text-xs text-slate-400 capitalize">{user.role.toLowerCase()}</span>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-950 hover:text-red-300 transition-colors mt-2"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Cerrar Sesión</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {view === 'dashboard' && <Dashboard onNew={() => setView('new-inspection')} />}
          {view === 'new-inspection' && <InspectionForm onComplete={() => setView('history')} />}
          {view === 'history' && <History isAdmin={user.role === UserRole.ADMIN} />}
        </div>
      </main>
    </div>
  );
};

export default App;
