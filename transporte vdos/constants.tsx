
import { UnitType } from './types';

export const CHECKLIST_ITEMS = [
  'Espejos',
  'Llantas',
  'Puertas',
  'Cofre',
  'Defensa',
  'Salpicaderas',
  'Golpes visibles',
  'Condiciones generales'
];

export const UNIT_SPECIFIC_ITEMS: Record<UnitType, string[]> = {
  [UnitType.TRACTOCAMION]: ['Quinta Rueda', 'Sistema de Aire', 'Luces de Cabina'],
  [UnitType.CAJA_SECA]: ['Sellos de Seguridad', 'Piso Interior', 'Puertas Traseras'],
  [UnitType.CAMIONETA]: ['Caja de Carga', 'Interiores', 'Nivel de Aceite'],
  [UnitType.DOLLY]: ['Cadenas de Seguridad', 'Lanza', 'Conexiones'],
  [UnitType.CONTENEDOR]: ['Puntos de Izaje', 'Paredes Laterales', 'Sello de Aduana']
};
