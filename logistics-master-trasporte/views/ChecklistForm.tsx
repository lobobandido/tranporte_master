
import React, { useState } from 'react';
import { UnitType, InspectionRecord, InspectionStatus, ChecklistItem as IChecklistItem } from '../types';
import { UNIT_CONFIGS } from '../constants';
import ChecklistItem from '../components/ChecklistItem';
import SignaturePad from '../components/SignaturePad';
import { getNextFolio, saveInspection } from '../services/inspectionService';

interface ChecklistFormProps {
  unitType: UnitType;
  supervisorName: string;
  onCancel: () => void;
  onComplete: () => void;
}

const ChecklistForm: React.FC<ChecklistFormProps> = ({ unitType, supervisorName, onCancel, onComplete }) => {
  const [step, setStep] = useState(1);
  const [unitId, setUnitId] = useState('');
  const [inspectionType, setInspectionType] = useState<'SALIDA' | 'RETORNO'>('SALIDA');
  const [items, setItems] = useState<IChecklistItem[]>(
    UNIT_CONFIGS[unitType].map((label, idx) => ({
      id: String(idx),
      label,
      status: InspectionStatus.SIN_DANO
    }))
  );
  const [notes, setNotes] = useState('');
  const [driverName, setDriverName] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [driverSignature, setDriverSignature] = useState('');
  const [supervisorSignature, setSupervisorSignature] = useState('');

  const handleStatusChange = (id: string, newStatus: InspectionStatus) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotos(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = () => {
    if (!unitId || !driverName || !driverSignature || !supervisorSignature) {
      alert('Por favor complete todos los campos obligatorios y firmas.');
      return;
    }

    const newRecord: InspectionRecord = {
      id: crypto.randomUUID(),
      folio: getNextFolio(),
      unitId,
      unitType,
      type: inspectionType,
      timestamp: new Date().toISOString(),
      supervisor: supervisorName,
      driver: driverName,
      items,
      photos,
      videos: [],
      notes,
      driverSignature,
      supervisorSignature,
    };

    saveInspection(newRecord);
    onComplete();
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-900">
      {/* Header */}
      <div className="bg-slate-900 border-b border-slate-800 p-4 sticky top-0 z-20 flex items-center justify-between">
        <button onClick={onCancel} className="text-slate-400">
          <span className="material-symbols-outlined">close</span>
        </button>
        <h2 className="font-bold text-lg text-white">Inspección {unitType}</h2>
        <div className="w-10"></div>
      </div>

      {/* Progress Bar */}
      <div className="bg-slate-800 h-1 flex w-full">
        <div 
          className="bg-primary-500 h-full transition-all duration-300" 
          style={{ width: `${(step / 4) * 100}%` }}
        ></div>
      </div>

      <main className="flex-1 overflow-y-auto p-4 space-y-6 pb-32">
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-2xl font-bold text-white">Detalles de la Unidad</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-2 uppercase tracking-wider">ID de Unidad / Placas</label>
                <input 
                  type="text"
                  value={unitId}
                  onChange={(e) => setUnitId(e.target.value)}
                  className="w-full bg-slate-800 border-slate-700 rounded-xl text-white h-14 focus:ring-primary-500"
                  placeholder="Ej. TR-102"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-2 uppercase tracking-wider">Tipo de Movimiento</label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setInspectionType('SALIDA')}
                    className={`flex-1 h-14 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                      inspectionType === 'SALIDA' ? 'bg-primary-600 border-transparent text-white' : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    <span className="material-symbols-outlined">logout</span> Salida
                  </button>
                  <button 
                    onClick={() => setInspectionType('RETORNO')}
                    className={`flex-1 h-14 rounded-xl font-bold flex items-center justify-center gap-2 border transition-all ${
                      inspectionType === 'RETORNO' ? 'bg-indigo-600 border-transparent text-white' : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    <span className="material-symbols-outlined">login</span> Retorno
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-400">checklist</span>
              Checklist de Inspección
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {items.map(item => (
                <ChecklistItem 
                  key={item.id}
                  label={item.label}
                  value={item.status}
                  onChange={(newStatus) => handleStatusChange(item.id, newStatus)}
                />
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-bold text-white">Evidencia Multimedia</h3>
            
            <div className="grid grid-cols-3 gap-2">
              <label className="aspect-square bg-slate-800 border-2 border-dashed border-slate-700 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-700 transition-colors">
                <span className="material-symbols-outlined text-3xl text-slate-500">add_a_photo</span>
                <span className="text-[10px] font-bold mt-1 text-slate-400 uppercase">Subir</span>
                <input type="file" multiple accept="image/*,video/*" className="hidden" onChange={handleFileChange} />
              </label>
              {photos.map((src, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden border border-slate-700 relative">
                  <img src={src} className="w-full h-full object-cover" />
                  <button onClick={() => setPhotos(prev => prev.filter((_, idx) => idx !== i))} className="absolute top-1 right-1 bg-red-500 size-6 rounded-full text-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">close</span>
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-400 uppercase tracking-wider">Notas Adicionales</label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-800 border-slate-700 rounded-xl text-white p-4 min-h-[120px] focus:ring-primary-500"
                placeholder="Describa cualquier observación importante..."
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-8 animate-fadeIn">
            <h3 className="text-xl font-bold text-white">Validación y Firmas</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-400 mb-2 uppercase tracking-wider">Nombre del Chofer</label>
                <input 
                  type="text"
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  className="w-full bg-slate-800 border-slate-700 rounded-xl text-white h-14"
                  placeholder="Nombre completo"
                />
              </div>
              <SignaturePad label="Firma del Chofer" onSave={setDriverSignature} />
              <div className="pt-4 border-t border-slate-800">
                <p className="text-xs text-slate-500 mb-4 italic">Al firmar como supervisor, valido que la inspección se realizó siguiendo los protocolos de seguridad de la empresa.</p>
                <SignaturePad label={`Firma de Supervisor (${supervisorName})`} onSave={setSupervisorSignature} />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer Nav */}
      <footer className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-md border-t border-slate-800 p-4 pb-8 flex gap-3 shadow-2xl">
        {step > 1 && (
          <button 
            onClick={() => setStep(s => s - 1)}
            className="flex-1 h-14 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold flex items-center justify-center gap-2"
          >
            Anterior
          </button>
        )}
        <button 
          onClick={() => {
            if (step < 4) setStep(s => s + 1);
            else handleSubmit();
          }}
          className="flex-[2] h-14 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary-900/20"
        >
          {step === 4 ? 'Finalizar Inspección' : 'Siguiente'}
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
};

export default ChecklistForm;
