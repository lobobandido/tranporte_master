
export enum UserRole {
  ADMIN = 'ADMIN',
  SUPERVISOR = 'SUPERVISOR',
  CHOFER = 'CHOFER'
}

export enum UnitType {
  TRACTO = 'Tractocamión',
  CAJA_SECA = 'Caja Seca',
  CAMIONETA = 'Camioneta',
  DOLLY = 'Dolly',
  CONTENEDOR = 'Contenedor'
}

export enum InspectionStatus {
  SIN_DANO = 'SIN_DANO',
  CON_DANO = 'CON_DANO',
  NO_APLICA = 'NO_APLICA'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  status: InspectionStatus;
  comment?: string;
}

export interface InspectionRecord {
  id: string;
  folio: string;
  unitId: string;
  unitType: UnitType;
  type: 'SALIDA' | 'RETORNO';
  timestamp: string;
  supervisor: string;
  driver: string;
  items: ChecklistItem[];
  photos: string[]; // base64 strings
  videos: string[]; // base64 or blob urls
  notes: string;
  supervisorSignature: string; // base64
  driverSignature: string; // base64
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
