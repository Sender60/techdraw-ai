import { Card, Divider } from 'antd';
import type { CalculationBlockData } from '../model/calculation-types';
import { getTotalLabel } from '../lib/calculation-total-label';

interface CalculationBlockProps {
  data: CalculationBlockData;
}

const CalculationBlock = ({ data }: CalculationBlockProps) => {
  return (
    <Card className="calculation-block" size="small">
      <h4 className="block-title">{data.title}</h4>

      <div className="calculation-items">
        {data.items.map((item, index) => (
          <div key={index} className="calculation-item">
            <span className="work-type">{item.workType}</span>
            <span className="price">{item.price}</span>
          </div>
        ))}
      </div>

      <Divider className="calculation-divider" />

      <div className="calculation-item">
        <span className="total-label">{getTotalLabel(data.title)}</span>
        <span className="total-price">{data.total}</span>
      </div>
    </Card>
  );
};

export default CalculationBlock;
