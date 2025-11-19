import { Card } from 'antd';

interface CalculationTotalProps {
  total: string;
  note: string;
  productionTime: string;
}

const CalculationTotal = ({ total, note, productionTime }: CalculationTotalProps) => {
  return (
    <Card className="calculation-total-block" size="small">
      <div className="final-total">
        <span className="final-label">Общая стоимость:</span>
        <span className="total-value">{total}</span>
      </div>

      <div className="calculation-notes">
        <div className="note">{note}</div>
        <div className="separator">•</div>
        <div className="production-time">Срок изготовления: {productionTime}</div>
      </div>
    </Card>
  );
};

export default CalculationTotal;
