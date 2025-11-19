import OperationsHeader from './operations-header';
import OperationCard from './operation-card';
import type { OperationsStats, Operation } from '../model/operation-types';
import { Card } from 'antd';

import '../operations-panel.scss';

const OperationsPanel = () => {
  const mockOperations: Operation[] = [
    {
      id: '1',
      name: 'Токарная обработка',
      action: 'Черновая и чистовая обточка наружных поверхностей',
      machine: 'Станок: 16К20',
      rank: 'Разряд: 4',
      accuracy: 'Точность: IT8',
      time: '4.2 ч',
      cost: '8,400 ₽',
      costPerHour: '2,000 ₽/ч',
      Preparation: '0.5ч',
      Processing: '3.2ч',
      Control: '0.5ч',
      progress: 35,
      status: 'Доступно',
    },
    {
      id: '2',
      name: 'Фрезерная обработка',
      action: 'Черновая и чистовая обточка наружных поверхностей',
      machine: 'Станок: 16К20',
      rank: 'Разряд: 4',
      accuracy: 'Точность: IT8',
      time: '4.2 ч',
      cost: '8,400 ₽',
      costPerHour: '2,000 ₽/ч',
      Preparation: '0.5ч',
      Processing: '3.2ч',
      Control: '0.5ч',
      progress: 35,
      status: 'Доступно',
    },
    {
      id: '3',
      name: 'Сверлильная обработка',
      action: 'Черновая и чистовая обточка наружных поверхностей',
      machine: 'Станок: 16К20',
      rank: 'Разряд: 4',
      accuracy: 'Точность: IT8',
      time: '4.2 ч',
      cost: '8,400 ₽',
      costPerHour: '2,000 ₽/ч',
      Preparation: '0.5ч',
      Processing: '3.2ч',
      Control: '0.5ч',
      progress: 35,
      status: 'Недоступно',
    },
    {
      id: '4',
      name: 'Шлифовальная обработка',
      action: 'Черновая и чистовая обточка наружных поверхностей',
      machine: 'Станок: 16К20',
      rank: 'Разряд: 4',
      accuracy: 'Точность: IT8',
      time: '4.2 ч',
      cost: '8,000 ₽',
      costPerHour: '2,000 ₽/ч',
      Preparation: '0.5ч',
      Processing: '3.2ч',
      Control: '0.5ч',
      progress: 30,
      status: 'Ограничено',
    },
  ];

  const mockStats: OperationsStats = {
    totalOperations: 4,
    totalTime: '8ч 45м',
  };

  return (
    <Card className="operations-panel">
      <OperationsHeader stats={mockStats} />

      <div className="operations-grid">
        {mockOperations.map((operation) => (
          <OperationCard key={operation.id} operation={operation} />
        ))}
      </div>
    </Card>
  );
};

export default OperationsPanel;
