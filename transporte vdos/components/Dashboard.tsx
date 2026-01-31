
import React from 'react';
import { storageService } from '../services/storageService';
import { InspectionType } from '../types';
import { PlusCircle, TrendingUp, TrendingDown, Package } from 'lucide-react';

interface DashboardProps {
  onNew: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNew }) => {
  const inspections = storageService.getInspections();
  const entries = inspections.filter(i => i.inspectionType === InspectionType.ENTRY).length;
  const exits = inspections.filter(i => i.inspectionType === InspectionType.EXIT).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Bienvenido de nuevo</h1>
          <p className="text-slate-500">Resumen de operaciones en patio.</p>
        </div>
        <button
          onClick={onNew}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-all shadow-lg hover:shadow-blue-200"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Nueva Inspección</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Package className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Total Inspecciones</p>
            <p className="text-2xl font-bold text-slate-900">{inspections.length}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-xl">
            <TrendingDown className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Retornos (Entradas)</p>
            <p className="text-2xl font-bold text-slate-900">{entries}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Salidas</p>
            <p className="text-2xl font-bold text-slate-900">{exits}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="font-bold text-slate-800">Actividad Reciente</h2>
          <span className="text-xs text-blue-600 font-bold uppercase tracking-wider">Últimos 5</span>
        </div>
        <div className="divide-y divide-slate-50">
          {inspections.slice(0, 5).map(ins => (
            <div key={ins.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className={`w-2 h-2 rounded-full ${ins.inspectionType === InspectionType.EXIT ? 'bg-orange-400' : 'bg-green-400'}`}></div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{ins.unitType} - {ins.unitId}</p>
                  <p className="text-xs text-slate-500">{new Date(ins.createdAt).toLocaleString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-mono font-bold text-slate-400">{ins.folio}</p>
                <p className="text-xs text-slate-600">{ins.inspectionType}</p>
              </div>
            </div>
          ))}
          {inspections.length === 0 && (
            <div className="p-8 text-center text-slate-400 italic">No hay registros recientes</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
