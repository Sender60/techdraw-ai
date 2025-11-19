export interface Operation {
  id: string;
  name: string;
  action: string;
  machine: string;
  rank: string;
  accuracy: string;
  time: string;
  cost: string;
  costPerHour: string;
  progress: number;
  Preparation: string;
  Processing: string;
  Control: string;
  status: 'Доступно' | 'Ограничено' | 'Недоступно';
}

export interface OperationsStats {
  totalOperations: number;
  totalTime: string;
}
