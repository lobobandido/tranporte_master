
import React, { useState, useMemo } from 'react';
import { storageService } from '../services/storageService';
import { pdfService } from '../services/pdfService';
import { InspectionRecord } from '../types';
import { Search, FileText, Trash2, Mail, Download } from 'lucide-react';

interface HistoryProps {
  isAdmin: boolean;
}

const History: React.FC<HistoryProps> = ({ isAdmin }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [data, setData] = useState(storageService.getInspections());

  const filteredData = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return data.filter(item => 
      item.folio.toLowerCase().includes(term) ||
      item.unitId.toLowerCase().includes(term) ||
      item.unitType.toLowerCase().includes(term) ||
      item.driverName.toLowerCase().includes(term)
    );
  }, [searchTerm, data]);

  const handleDelete = (id: string) => {
    if (window.confirm('¿Está seguro de eliminar este registro? Esta acción no se puede deshacer.')) {
      storageService.deleteInspection(id);
      setData(storageService.getInspections());
    }
  };

  const handleDownload = (record: InspectionRecord) => {
    pdfService.generatePDF(record);
  };

  const handleEmail = (record: InspectionRecord) => {
    const email = prompt('Ingrese el correo electrónico para enviar el reporte:', 'supervisor@empresa.com');
    if (email) {
      pdfService.sendEmail(record, email);
      alert('Reporte enviado con éxito.');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Historial de Inspecciones</h1>
        <p className="text-slate-500">Consulte y gestione todos los registros de patio.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Buscar por folio, unidad o chofer..."
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Folio / Fecha</th>
                <th className="px-6 py-4">Unidad</th>
                <th className="px-6 py-4">Tipo</th>
                <th className="px-6 py-4">Personal</th>
                <th className="px-6 py-4 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-mono font-bold text-blue-600">{item.folio}</div>
                    <div className="text-slate-400 text-xs">{new Date(item.createdAt).toLocaleString()}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900">{item.unitId}</div>
                    <div className="text-slate-500 text-xs">{item.unitType}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${item.inspectionType === 'Salida' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                      {item.inspectionType}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-slate-900 font-medium">{item.driverName}</div>
                    <div className="text-slate-400 text-xs">Sup: {item.supervisorName}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center space-x-2">
                      <button 
                        onClick={() => handleDownload(item)}
                        className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="Descargar PDF">
                        <Download className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => handleEmail(item)}
                        className="p-2 text-slate-400 hover:text-indigo-600 transition-colors" title="Enviar por Email">
                        <Mail className="w-5 h-5" />
                      </button>
                      {isAdmin && (
                        <button 
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-slate-400 hover:text-red-600 transition-colors" title="Eliminar registro">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                    No se encontraron registros que coincidan con la búsqueda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default History;
