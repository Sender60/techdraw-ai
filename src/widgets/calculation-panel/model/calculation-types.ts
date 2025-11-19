export interface CalculationItem {
  workType: string;
  price: string;
}

export interface CalculationBlockData {
  title: string;
  items: CalculationItem[];
  total: string;
}

export interface CalculationData {
  blocks: CalculationBlockData[];
  finalTotal: string;
  note: string;
  productionTime: string;
}
