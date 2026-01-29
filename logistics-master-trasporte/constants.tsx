
import React from 'react';
import { UnitType, InspectionStatus } from './types';

export const UNIT_CONFIGS = {
  [UnitType.TRACTO]: [
    'Espejos', 'Llantas', 'Puertas', 'Cofre', 'Defensa', 'Salpicaderas', 'Golpes visibles', 'Niveles de Aceite', 'Quinta Rueda'
  ],
  [UnitType.CAJA_SECA]: [
    'Espejos', 'Llantas', 'Puertas traseras', 'Techo', 'Piso', 'Patines', 'Golpes visibles'
  ],
  [UnitType.CAMIONETA]: [
    'Espejos', 'Llantas', 'Puertas', 'Cofre', 'Defensa', 'Interiores', 'Golpes visibles'
  ],
  [UnitType.DOLLY]: [
    'Llantas', 'Lanzas', 'Cadenas', 'Quinta Rueda', 'Sistema Eléctrico', 'Golpes visibles'
  ],
  [UnitType.CONTENEDOR]: [
    'Paredes', 'Puertas', 'Sellos', 'Piso', 'Techo', 'Golpes visibles'
  ],
};

export const STATUS_LABELS = {
  [InspectionStatus.SIN_DANO]: { label: 'Sin daño', color: 'bg-green-500', icon: 'check_circle' },
  [InspectionStatus.CON_DANO]: { label: 'Con daño', color: 'bg-yellow-500', icon: 'warning' },
  [InspectionStatus.NO_APLICA]: { label: 'No aplica', color: 'bg-slate-500', icon: 'cancel' },
};
