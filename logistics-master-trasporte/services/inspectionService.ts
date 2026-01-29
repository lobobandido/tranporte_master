
import { InspectionRecord } from '../types';

const STORAGE_KEY = 'logistics_inspections';

export const saveInspection = (record: InspectionRecord): void => {
  const history = getInspections();
  history.unshift(record);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
};

export const getInspections = (): InspectionRecord[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const deleteInspection = (id: string): void => {
  const history = getInspections();
  const filtered = history.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const getNextFolio = (): string => {
  const history = getInspections();
  const count = history.length + 1001;
  return `INS-${count}`;
};
