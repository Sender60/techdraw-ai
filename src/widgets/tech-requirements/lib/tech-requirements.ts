import { MaterialsIcon, PrecisionIcon, HeatTreatmentIcon } from '@/shared/ui/icons';
import type { ComponentType } from 'react';

export const getTechRequirementsIcon = (techRequirementsName: string): ComponentType => {
  const iconMap: Record<string, ComponentType> = {
    Материал: MaterialsIcon,
    Термообработка: HeatTreatmentIcon,
    Точность: PrecisionIcon,
  };

  return iconMap[techRequirementsName] || iconMap['Материал'];
};
