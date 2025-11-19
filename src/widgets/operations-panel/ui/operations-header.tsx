import { Typography, Space } from 'antd';

const { Text } = Typography;

interface OperationsHeaderProps {
  stats: {
    totalOperations: number;
    totalTime: string;
  };
}

const OperationsHeader = ({ stats }: OperationsHeaderProps) => {
  return (
    <div className="operations-header">
      <Typography.Title level={4} style={{ margin: 0 }}>
        Производственные операции
      </Typography.Title>

      <Space size="large">
        <Text>Всего операций: {stats.totalOperations}</Text>
        <div className="separator">|</div>
        <Text>Общее время: {stats.totalTime}</Text>
      </Space>
    </div>
  );
};

export default OperationsHeader;
