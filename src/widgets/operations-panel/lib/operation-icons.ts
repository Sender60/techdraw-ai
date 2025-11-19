import { DrillingOperationIcon, GrindingOperationIcon, MillingOperationIcon, TurningOperationIcon } from '@/shared/ui/icons';

interface OperationData {
  icon: React.ComponentType;
  color: string;
}
export const getOperationData = (operationName: string): OperationData => {
  const iconMap: Record<string, OperationData> = {
    'Токарная обработка': {
      icon: TurningOperationIcon,
      color: '#1677ff',
    },
    'Фрезерная обработка': {
      icon: MillingOperationIcon,
      color: '#16A34A',
    },
    'Сверлильная обработка': {
      icon: DrillingOperationIcon,
      color: '#CA8A04',
    },
    'Шлифовальная обработка': {
      icon: GrindingOperationIcon,
      color: '#9333EA',
    },
  };

  return iconMap[operationName] || iconMap['Токарная обработка'];
};
