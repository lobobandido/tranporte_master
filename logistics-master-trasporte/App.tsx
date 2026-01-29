
import React, { useState, useEffect } from 'react';
import { User, UserRole, UnitType, InspectionRecord } from './types';
import { login } from './services/authService';
import Dashboard from './views/Dashboard';
import ChecklistForm from './views/ChecklistForm';
import { getInspections, deleteInspection } from './services/inspectionService';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<'LOGIN' | 'DASHBOARD' | 'UNIT_SELECTOR' | 'FORM' | 'HISTORY' | 'DETAIL'>('LOGIN');
  const [selectedUnitType, setSelectedUnitType] = useState<UnitType | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<InspectionRecord | null>(null);
  
  // Login states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = login(email, password);
    if (user) {
      setCurrentUser(user);
      setView('DASHBOARD');
    } else {
      setLoginError('Credenciales incorrectas');
    }
  };

  const startNewInspection = (type: UnitType) => {
    setSelectedUnitType(type);
    setView('FORM');
  };

  const viewDetail = (record: InspectionRecord) => {
    setSelectedRecord(record);
    setView('DETAIL');
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Está seguro de eliminar este registro? Solo los administradores pueden hacer esto.')) {
      deleteInspection(id);
      setView('DASHBOARD');
    }
  };

  if (view === 'LOGIN') {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-6">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary-900/40">
              <span className="material-symbols-outlined text-white text-5xl">local_shipping</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Logistics Inspect</h1>
            <p className="text-slate-500 mt-2">Control vehicular inteligente</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full bg-slate-900 border-slate-800 rounded-xl text-white h-14 px-4 focus:ring-primary-500 border-2" 
                placeholder="admin@logistics.com"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-slate-900 border-slate-800 rounded-xl text-white h-14 px-4 focus:ring-primary-500 border-2" 
                placeholder="••••••••"
              />
            </div>
            {loginError && <p className="text-red-400 text-sm text-center font-medium">{loginError}</p>}
            <button type="submit" className="w-full bg-primary-600 hover:bg-primary-500 text-white h-14 rounded-xl font-bold shadow-lg transition-all active:scale-[0.98]">
              Iniciar Sesión
            </button>
          </form>

          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <p className="text-xs font-bold text-slate-500 uppercase text-center mb-3">Cuentas de Prueba</p>
            <div className="grid grid-cols-1 gap-2">
              <button onClick={() => {setEmail('admin@logistics.com'); setPassword('admin123');}} className="text-left p-2 rounded-lg bg-slate-800 text-xs hover:bg-slate-700 transition-colors">
                <span className="font-bold text-primary-400">Admin:</span> admin@logistics.com / admin123
              </button>
              <button onClick={() => {setEmail('supervisor@logistics.com'); setPassword('super123');}} className="text-left p-2 rounded-lg bg-slate-800 text-xs hover:bg-slate-700 transition-colors">
                <span className="font-bold text-indigo-400">Supervisor:</span> supervisor@logistics.com / super123
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-950 flex flex-col">
      {view === 'DASHBOARD' && (
        <>
          <header className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/80 backdrop-blur sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <img src={currentUser?.avatar} className="size-10 rounded-full border-2 border-primary-500/20" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Bienvenido</p>
                <h2 className="text-sm font-bold text-white">{currentUser?.name}</h2>
              </div>
            </div>
            <button onClick={() => setView('LOGIN')} className="size-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400">
              <span className="material-symbols-outlined">logout</span>
            </button>
          </header>
          <main className="flex-1 overflow-y-auto pb-24">
            <Dashboard 
              userRole={currentUser?.role || UserRole.CHOFER} 
              onNewInspection={() => setView('UNIT_SELECTOR')} 
              onViewRecord={viewDetail}
            />
          </main>
          <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 p-4 pb-8 flex justify-around">
            <button onClick={() => setView('DASHBOARD')} className="flex flex-col items-center gap-1 text-primary-500">
              <span className="material-symbols-outlined">home</span>
              <span className="text-[10px] font-bold uppercase">Inicio</span>
            </button>
            <button onClick={() => setView('UNIT_SELECTOR')} className="flex flex-col items-center gap-1 text-slate-500">
              <span className="material-symbols-outlined">local_shipping</span>
              <span className="text-[10px] font-bold uppercase">Unidades</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-slate-500">
              <span className="material-symbols-outlined">history</span>
              <span className="text-[10px] font-bold uppercase">Historial</span>
            </button>
          </nav>
        </>
      )}

      {view === 'UNIT_SELECTOR' && (
        <div className="flex flex-col min-h-screen bg-slate-950">
          <header className="p-4 flex items-center gap-4 bg-slate-900 border-b border-slate-800">
            <button onClick={() => setView('DASHBOARD')} className="text-slate-400">
              <span className="material-symbols-outlined">arrow_back_ios</span>
            </button>
            <h2 className="font-bold text-lg text-white">Seleccionar Unidad</h2>
          </header>
          <div className="p-4 grid grid-cols-1 gap-3">
            {Object.values(UnitType).map(type => (
              <button 
                key={type}
                onClick={() => startNewInspection(type)}
                className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700 flex items-center gap-5 hover:bg-slate-800 transition-all active:scale-[0.98]"
              >
                <div className="size-14 rounded-2xl bg-primary-600/20 text-primary-400 flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">
                    {type === UnitType.TRACTO ? 'local_shipping' : type === UnitType.CAJA_SECA ? 'rv_hookup' : type === UnitType.CONTENEDOR ? 'inventory_2' : 'airport_shuttle'}
                  </span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-white text-lg">{type}</p>
                  <p className="text-xs text-slate-500">Iniciar checklist de seguridad</p>
                </div>
                <span className="material-symbols-outlined ml-auto text-slate-600">chevron_right</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {view === 'FORM' && selectedUnitType && (
        <ChecklistForm 
          unitType={selectedUnitType} 
          supervisorName={currentUser?.name || ''}
          onCancel={() => setView('DASHBOARD')}
          onComplete={() => setView('DASHBOARD')}
        />
      )}

      {view === 'DETAIL' && selectedRecord && (
        <div className="flex flex-col min-h-screen bg-slate-950">
          <header className="p-4 flex items-center justify-between bg-slate-900 border-b border-slate-800 sticky top-0 z-20">
            <div className="flex items-center gap-4">
              <button onClick={() => setView('DASHBOARD')} className="text-slate-400">
                <span className="material-symbols-outlined">arrow_back_ios</span>
              </button>
              <h2 className="font-bold text-lg text-white">Folio: {selectedRecord.folio}</h2>
            </div>
            {currentUser?.role === UserRole.ADMIN && (
              <button onClick={() => handleDelete(selectedRecord.id)} className="text-red-400">
                <span className="material-symbols-outlined">delete</span>
              </button>
            )}
          </header>
          <main className="flex-1 overflow-y-auto p-4 space-y-6 pb-10">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500 text-sm">Fecha/Hora</span>
                <span className="text-white text-sm font-semibold">{new Date(selectedRecord.timestamp).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 text-sm">Unidad</span>
                <span className="text-white text-sm font-semibold">{selectedRecord.unitId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 text-sm">Tipo de Unidad</span>
                <span className="text-white text-sm font-semibold">{selectedRecord.unitType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 text-sm">Chofer</span>
                <span className="text-white text-sm font-semibold">{selectedRecord.driver}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 text-sm">Supervisor</span>
                <span className="text-white text-sm font-semibold">{selectedRecord.supervisor}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-slate-200">Resultados de Inspección</h3>
              {selectedRecord.items.map(item => (
                <div key={item.id} className="flex justify-between items-center p-3 bg-slate-900 rounded-lg border border-slate-800">
                  <span className="text-sm font-medium">{item.label}</span>
                  <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider ${
                    item.status === 'SIN_DANO' ? 'bg-green-500/20 text-green-400' : 
                    item.status === 'CON_DANO' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-slate-500/20 text-slate-400'
                  }`}>
                    {item.status.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>

            {selectedRecord.photos.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-bold text-slate-200">Evidencia</h3>
                <div className="grid grid-cols-2 gap-2">
                  {selectedRecord.photos.map((p, i) => (
                    <img key={i} src={p} className="w-full h-40 object-cover rounded-xl border border-slate-700" />
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-800">
              <div className="space-y-2">
                <p className="text-[10px] uppercase font-bold text-slate-500 text-center">Firma Chofer</p>
                <img src={selectedRecord.driverSignature} className="w-full h-20 object-contain bg-white rounded-lg p-2" />
              </div>
              <div className="space-y-2">
                <p className="text-[10px] uppercase font-bold text-slate-500 text-center">Firma Supervisor</p>
                <img src={selectedRecord.supervisorSignature} className="w-full h-20 object-contain bg-white rounded-lg p-2" />
              </div>
            </div>

            <button className="w-full bg-primary-600 text-white font-bold h-14 rounded-xl flex items-center justify-center gap-2 mt-4">
              <span className="material-symbols-outlined">picture_as_pdf</span>
              Generar y Enviar PDF
            </button>
          </main>
        </div>
      )}
    </div>
  );
};

export default App;
