
import React, { useState } from 'react';
import { UnitType, InspectionStatus, InspectionType, ChecklistItem } from '../types';
import { CHECKLIST_ITEMS, UNIT_SPECIFIC_ITEMS } from '../constants';
import { storageService } from '../services/storageService';
import { pdfService } from '../services/pdfService';
import SignaturePad from './SignaturePad';
import { Camera, Video, ChevronRight, ChevronLeft, Check, AlertTriangle, MinusCircle, Save } from 'lucide-react';

interface InspectionFormProps {
  onComplete: () => void;
}

const InspectionForm: React.FC<InspectionFormProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [unitType, setUnitType] = useState<UnitType>(UnitType.TRACTOCAMION);
  const [unitId, setUnitId] = useState('');
  const [inspectionType, setInspectionType] = useState<InspectionType>(InspectionType.EXIT);
  const [driverName, setDriverName] = useState('');
  const [supervisorName, setSupervisorName] = useState('');
  const [observations, setObservations] = useState('');
  
  const [items, setItems] = useState<ChecklistItem[]>(() => 
    CHECKLIST_ITEMS.map(label => ({ id: crypto.randomUUID(), label, status: InspectionStatus.OK }))
  );

  const [driverSignature, setDriverSignature] = useState('');
  const [supervisorSignature, setSupervisorSignature] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const handleUnitTypeChange = (type: UnitType) => {
    setUnitType(type);
    const baseItems = CHECKLIST_ITEMS.map(label => ({ id: crypto.randomUUID(), label, status: InspectionStatus.OK }));
    const extraItems = UNIT_SPECIFIC_ITEMS[type].map(label => ({ id: crypto.randomUUID(), label, status: InspectionStatus.OK }));
    setItems([...baseItems, ...extraItems]);
  };

  const updateItemStatus = (id: string, status: InspectionStatus) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, status } : item));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'photo' | 'video') => {
    const files = e.target.files;
    if (!files) return;

    if (type === 'photo') {
      // Fix: Explicitly cast 'file' to 'File' to ensure it is recognized as a 'Blob' by reader.readAsDataURL
      Array.from(files).forEach((file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => setPhotos(prev => [...prev, reader.result as string]);
        reader.readAsDataURL(file);
      });
    } else {
      const file = files[0];
      if (file.size > 100 * 1024 * 1024) { // 100MB limit for demo
        alert('El video es demasiado grande.');
        return;
      }
      setVideoFile(file);
    }
  };

  const handleSubmit = async () => {
    if (!unitId || !driverName || !supervisorName || !driverSignature || !supervisorSignature) {
      alert('Por favor complete todos los campos obligatorios y las firmas.');
      return;
    }

    const record = {
      id: crypto.randomUUID(),
      folio: storageService.generateFolio(),
      unitType,
      unitId,
      inspectionType,
      items,
      photos,
      videos: videoFile ? [URL.createObjectURL(videoFile)] : [],
      observations,
      driverName,
      driverSignature,
      supervisorName,
      supervisorSignature,
      createdAt: Date.now(),
      createdBy: supervisorName
    };

    storageService.saveInspection(record);
    await pdfService.generatePDF(record);
    onComplete();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in slide-in-from-right-4 duration-500">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-slate-100">
          <div 
            className="h-full bg-blue-600 transition-all duration-300" 
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        <div className="p-6 md:p-8">
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">1. Datos Generales</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Inspección</label>
                  <select 
                    value={inspectionType}
                    onChange={e => setInspectionType(e.target.value as InspectionType)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={InspectionType.EXIT}>Salida de Patio</option>
                    <option value={InspectionType.ENTRY}>Retorno a Patio</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Unidad</label>
                  <select 
                    value={unitType}
                    onChange={e => handleUnitTypeChange(e.target.value as UnitType)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {Object.values(UnitType).map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">ID de la Unidad (Placas/Económico)</label>
                  <input
                    type="text"
                    placeholder="Ej: ECO-452 / ABC-123"
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    value={unitId}
                    onChange={e => setUnitId(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-900">2. Lista de Verificación</h2>
                <span className="text-xs font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded-md">{unitType}</span>
              </div>
              <div className="space-y-3">
                {items.map(item => (
                  <div key={item.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors gap-4">
                    <span className="font-medium text-slate-700">{item.label}</span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => updateItemStatus(item.id, InspectionStatus.OK)}
                        className={`flex-1 md:flex-none flex items-center justify-center space-x-1 px-3 py-2 rounded-lg text-xs font-bold transition-all ${item.status === InspectionStatus.OK ? 'bg-green-600 text-white shadow-lg shadow-green-100' : 'bg-white text-slate-400 border border-slate-200 hover:bg-slate-100'}`}
                      >
                        <Check className="w-4 h-4" />
                        <span>SIN DAÑO</span>
                      </button>
                      <button
                        onClick={() => updateItemStatus(item.id, InspectionStatus.DAMAGED)}
                        className={`flex-1 md:flex-none flex items-center justify-center space-x-1 px-3 py-2 rounded-lg text-xs font-bold transition-all ${item.status === InspectionStatus.DAMAGED ? 'bg-amber-500 text-white shadow-lg shadow-amber-100' : 'bg-white text-slate-400 border border-slate-200 hover:bg-slate-100'}`}
                      >
                        <AlertTriangle className="w-4 h-4" />
                        <span>CON DAÑO</span>
                      </button>
                      <button
                        onClick={() => updateItemStatus(item.id, InspectionStatus.NA)}
                        className={`flex-1 md:flex-none flex items-center justify-center space-x-1 px-3 py-2 rounded-lg text-xs font-bold transition-all ${item.status === InspectionStatus.NA ? 'bg-slate-500 text-white shadow-lg shadow-slate-100' : 'bg-white text-slate-400 border border-slate-200 hover:bg-slate-100'}`}
                      >
                        <MinusCircle className="w-4 h-4" />
                        <span>N/A</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">3. Evidencia Multimedia</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-700">Fotografías (Múltiples)</label>
                  <div className="flex flex-wrap gap-2">
                    {photos.map((p, i) => (
                      <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border-2 border-slate-200">
                        <img src={p} alt="evidence" className="w-full h-full object-cover" />
                        <button onClick={() => setPhotos(prev => prev.filter((_, idx) => idx !== i))} className="absolute top-0 right-0 bg-red-600 text-white p-0.5 rounded-bl-lg">
                          <MinusCircle className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    <label className="w-20 h-20 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50 text-slate-400 hover:text-blue-500 hover:border-blue-500 transition-all">
                      <Camera className="w-6 h-6" />
                      <span className="text-[10px] mt-1">Añadir</span>
                      <input type="file" multiple accept="image/*" className="hidden" onChange={e => handleFileChange(e, 'photo')} />
                    </label>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-700">Video (Máx 2 min)</label>
                  {videoFile ? (
                    <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Video className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-medium text-blue-900 truncate max-w-[150px]">{videoFile.name}</span>
                      </div>
                      <button onClick={() => setVideoFile(null)} className="text-red-600 hover:bg-red-50 p-1 rounded-lg">
                        <MinusCircle className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center space-x-3 p-4 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:bg-slate-50 text-slate-500 hover:text-blue-500 hover:border-blue-500 transition-all">
                      <Video className="w-5 h-5" />
                      <span className="text-sm font-medium">Grabar o subir video</span>
                      <input type="file" accept="video/*" className="hidden" onChange={e => handleFileChange(e, 'video')} />
                    </label>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-700">Observaciones y Notas Adicionales</label>
                <textarea
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
                  placeholder="Detalle cualquier anomalía o comentario relevante..."
                  value={observations}
                  onChange={e => setObservations(e.target.value)}
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">4. Finalizar y Firmar</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del Chofer</label>
                    <input
                      type="text"
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                      value={driverName}
                      onChange={e => setDriverName(e.target.value)}
                    />
                  </div>
                  <SignaturePad label="Firma del Chofer" onSave={setDriverSignature} />
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del Supervisor de Patio</label>
                    <input
                      type="text"
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                      value={supervisorName}
                      onChange={e => setSupervisorName(e.target.value)}
                    />
                  </div>
                  <SignaturePad label="Firma del Supervisor" onSave={setSupervisorSignature} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <button
            onClick={() => setStep(s => Math.max(1, s - 1))}
            disabled={step === 1}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${step === 1 ? 'text-slate-300' : 'text-slate-600 hover:bg-slate-200'}`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Anterior</span>
          </button>

          {step < 4 ? (
            <button
              onClick={() => setStep(s => s + 1)}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-bold text-sm shadow-lg shadow-blue-100 transition-all"
            >
              <span>Siguiente</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-lg font-bold text-sm shadow-lg shadow-green-100 transition-all"
            >
              <Save className="w-5 h-5" />
              <span>Finalizar Inspección</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InspectionForm;
