import CalculationBlock from './calculation-block';
import CalculationTotal from './calculation-total';
import type { CalculationData } from '../model/calculation-types';
import { Card } from 'antd';

import '../calculation-panel.scss';

const mockData: CalculationData = {
  blocks: [
    {
      title: 'Трудозатраты',
      items: [
        { workType: 'Токарная (4.2ч х 2000₽)', price: '8,400 ₽' },
        { workType: 'Фрезерная (3.8ч х 2000₽)', price: '7,600 ₽' },
        { workType: 'Сверлильная (1.5ч х 1500₽)', price: '2,250 ₽' },
        { workType: 'Шлифовка (2.3ч х 2500₽)', price: '5,750 ₽' },
      ],
      total: '24,000 ₽',
    },
    {
      title: 'Материалы и расходники',
      items: [
        { workType: 'Заготовка Ø80х150 (Сталь 45)', price: '3,200 ₽' },
        { workType: 'Режущий инструмент', price: '1,800 ₽' },
        { workType: 'СОЖ и расходники', price: '500 ₽' },
      ],
      total: '5,500 ₽',
    },
    {
      title: 'Дополнительные расходы',
      items: [
        { workType: 'Накладные расходы (15%)', price: '4,425 ₽' },
        { workType: 'Прибыль (10%)', price: '2,950 ₽' },
      ],
      total: '7,375 ₽',
    },
  ],
  finalTotal: '36,875 ₽',
  note: 'НДС не включён',
  productionTime: '5-7 дней',
};

export const CalculationPanel = () => {
  return (
    <Card className="calculation-panel">
      <h3 className="calculation-panel-title">Детальная калькуляция</h3>
      <div className="calculation-blocks">
        {mockData.blocks.map((block, index) => (
          <CalculationBlock key={index} data={block} />
        ))}
      </div>

      <CalculationTotal total={mockData.finalTotal} note={mockData.note} productionTime={mockData.productionTime} />
    </Card>
  );
};

export default CalculationPanel;
