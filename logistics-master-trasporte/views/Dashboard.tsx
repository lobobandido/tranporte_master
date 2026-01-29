
import React from 'react';
import { InspectionRecord, UserRole } from '../types';
import { getInspections } from '../services/inspectionService';

interface DashboardProps {
  userRole: UserRole;
  onNewInspection: () => void;
  onViewRecord: (record: InspectionRecord) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ userRole, onNewInspection, onViewRecord }) => {
  const history = getInspections();
  const recent = history.slice(0, 5);

  const stats = [
    { label: 'Totales', value: history.length, icon: 'analytics', color: 'text-primary-400' },
    { label: 'Hoy', value: history.filter(i => new Date(i.timestamp).toDateString() === new Date().toDateString()).length, icon: 'today', color: 'text-green-400' },
    { label: 'Alertas', value: history.filter(i => i.items.some(item => item.status === 'CON_DANO')).length, icon: 'warning', color: 'text-yellow-400' }
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-slate-800/50 border border-slate-700 p-3 rounded-xl">
            <div className="flex justify-between items-center mb-1">
              <span className={`material-symbols-outlined text-xl ${stat.color}`}>{stat.icon}</span>
            </div>
            <p className="text-2xl font-bold text-white leading-none">{stat.value}</p>
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Main Action */}
      <button
        onClick={onNewInspection}
        className="w-full bg-primary-600 hover:bg-primary-500 text-white h-16 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-xl shadow-primary-900/20 active:scale-[0.98] transition-all"
      >
        <span className="material-symbols-outlined text-2xl">add_circle</span>
        Nueva Inspección
      </button>

      {/* Recent List */}
      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-bold text-lg text-slate-100">Actividad Reciente</h3>
          <button className="text-primary-400 text-sm font-semibold">Ver Historial</button>
        </div>
        
        <div className="space-y-3">
          {recent.length === 0 ? (
            <div className="text-center py-10 text-slate-500">
              <span className="material-symbols-outlined text-5xl mb-2 opacity-20">inventory_2</span>
              <p>No hay inspecciones registradas</p>
            </div>
          ) : (
            recent.map((record) => (
              <div 
                key={record.id}
                onClick={() => onViewRecord(record)}
                className="bg-slate-800/40 p-4 rounded-xl border border-slate-700 flex items-center gap-4 active:bg-slate-800 cursor-pointer transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-slate-700 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-slate-400">
                    {record.type === 'SALIDA' ? 'logout' : 'login'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <p className="font-bold text-white truncate">{record.unitId}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                      record.type === 'SALIDA' ? 'bg-blue-500/20 text-blue-400' : 'bg-indigo-500/20 text-indigo-400'
                    }`}>
                      {record.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 truncate">{record.unitType} • {new Date(record.timestamp).toLocaleString()}</p>
                </div>
                <span className="material-symbols-outlined text-slate-600">chevron_right</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
