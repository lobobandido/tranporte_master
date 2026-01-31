
export enum UserRole {
  ADMIN = 'ADMIN',
  SUPERVISOR = 'SUPERVISOR',
  DRIVER = 'DRIVER'
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export enum UnitType {
  TRACTOCAMION = 'Tractocamión',
  CAJA_SECA = 'Caja Seca',
  CAMIONETA = 'Camioneta',
  DOLLY = 'Dolly',
  CONTENEDOR = 'Contenedor'
}

export enum InspectionStatus {
  OK = 'OK',
  DAMAGED = 'DAMAGED',
  NA = 'NA'
}

export enum InspectionType {
  EXIT = 'Salida',
  ENTRY = 'Retorno'
}

export interface ChecklistItem {
  id: string;
  label: string;
  status: InspectionStatus;
  comment?: string;
}

export interface Evidence {
  type: 'photo' | 'video';
  url: string;
  timestamp: number;
}

export interface InspectionRecord {
  id: string;
  folio: string;
  unitType: UnitType;
  unitId: string;
  inspectionType: InspectionType;
  items: ChecklistItem[];
  photos: string[];
  videos: string[];
  observations: string;
  driverName: string;
  driverSignature: string;
  supervisorName: string;
  supervisorSignature: string;
  createdAt: number;
  createdBy: string;
}
