import { Card } from 'antd';
import type { TechSpecData } from '../model/tech-requirements';
import TechRequirementsBlock from './tech-requirements-block';

import '../tech-requirements.scss';

const mockData: TechSpecData = {
  cards: [
    {
      title: 'Материал',
      items: [
        { name: 'Марка', value: 'Сталь 45' },
        { name: 'ГОСТ', value: '1050-2013' },
        { name: 'Заготовка', value: 'Ø80х150' },
        { name: 'Масса', value: '5.8 кг' },
      ],
    },
    {
      title: 'Термообработка',
      items: [
        { name: 'Тип', value: 'Закалка+отпуск' },
        { name: 'Твердость', value: '45-50 HRC' },
        { name: 'Время', value: '8 часов' },
        { name: 'Стоимость', value: '2,500 ₽' },
      ],
    },
    {
      title: 'Точность',
      items: [
        { name: 'Допуски', value: 'IT7-IT8' },
        { name: 'Шероховатость', value: 'Ra 1.6- 3.2' },
        { name: 'Контроль', value: '100%' },
        { name: 'Средства', value: 'КИМ' },
      ],
    },
  ],
};

export const TechRequirements = () => {
  return (
    <Card className="specification-panel">
      <h3 className="specification-panel-title">Технические требования</h3>
      <div className="specification-cards">
        {mockData.cards.map((card, index) => (
          <TechRequirementsBlock key={index} data={card} />
        ))}
      </div>
    </Card>
  );
};

export default TechRequirements;
