
import React from 'react';
import { InspectionStatus } from '../types';
import { STATUS_LABELS } from '../constants';

interface ChecklistItemProps {
  label: string;
  value: InspectionStatus;
  onChange: (newStatus: InspectionStatus) => void;
}

const ChecklistItem: React.FC<ChecklistItemProps> = ({ label, value, onChange }) => {
  return (
    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-slate-700 flex items-center justify-center">
          <span className="material-symbols-outlined text-primary-400">build</span>
        </div>
        <span className="font-semibold text-slate-200">{label}</span>
      </div>
      <div className="flex gap-2">
        {Object.entries(STATUS_LABELS).map(([status, config]) => (
          <button
            key={status}
            onClick={() => onChange(status as InspectionStatus)}
            className={`flex-1 flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${
              value === status 
                ? `${config.color} text-white border-transparent shadow-lg shadow-${config.color.split('-')[1]}/20`
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
            }`}
          >
            <span className="material-symbols-outlined text-lg mb-1">{config.icon}</span>
            <span className="text-[10px] font-bold uppercase tracking-tight">{config.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ChecklistItem;
