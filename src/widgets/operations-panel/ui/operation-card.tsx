import { Card, Progress } from 'antd';
import type { Operation } from '../model/operation-types';
import { getOperationData } from '../lib/operation-icons';
import { CheckOutlined, WarningFilled, CloseOutlined } from '@ant-design/icons';

interface OperationCardProps {
  operation: Operation;
}

export const OperationCard = ({ operation }: OperationCardProps) => {
  const statusConfig = {
    Доступно: { color: '#10B981', icon: <CheckOutlined /> },
    Ограничено: { color: '#F59E0B', icon: <WarningFilled /> },
    Недоступно: { color: '#eb2d2d', icon: <CloseOutlined /> },
  };

  const { icon: OperationIcon, color: operationColor } = getOperationData(operation.name);

  return (
    <Card className="operation-card">
      <div className="operation-main">
        <OperationIcon />
        <div className="operation-info">
          <div className="operation-row">
            <span className="operation-name">{operation.name}</span>
            <span className="operation-time">{operation.time}</span>
          </div>

          <div className="operation-row">
            <span className="operation-action">{operation.action}</span>
            <span className="operation-cost">{operation.cost}</span>
          </div>

          <div className="operation-row">
            <span className="operation-details">
              {operation.machine} {operation.rank} {operation.accuracy}
            </span>
            <span className="operation-cost-per-hour">{operation.costPerHour}</span>
          </div>
        </div>
      </div>

      <div className="operation-progress">
        <Progress percent={operation.progress} size="small" showInfo={false} strokeColor={operationColor} />
      </div>

      <div className="operation-footer">
        <span className="operation-details">
          Подготовка: {operation.Preparation} • Обработка: {operation.Processing} • Контроль: {operation.Control}
        </span>

        <span style={{ color: statusConfig[operation.status].color }}>
          {statusConfig[operation.status].icon} {operation.status}
        </span>
      </div>
    </Card>
  );
};

export default OperationCard;
