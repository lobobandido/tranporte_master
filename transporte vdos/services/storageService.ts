
import { InspectionRecord } from '../types';

const STORAGE_KEY = 'logicheck_inspections';

export const storageService = {
  getInspections: (): InspectionRecord[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveInspection: (record: InspectionRecord) => {
    const inspections = storageService.getInspections();
    inspections.unshift(record);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inspections));
  },

  deleteInspection: (id: string) => {
    const inspections = storageService.getInspections();
    const filtered = inspections.filter(i => i.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  },

  generateFolio: (): string => {
    const count = storageService.getInspections().length + 1;
    const date = new Date();
    const year = date.getFullYear();
    return `FOL-${year}-${count.toString().padStart(4, '0')}`;
  }
};
