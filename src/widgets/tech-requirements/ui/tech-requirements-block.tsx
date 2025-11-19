import type { TechSpecCard } from '../model/tech-requirements';
import { Card, Space } from 'antd';
import { getTechRequirementsIcon } from '../lib/tech-requirements';

interface SpecCardProps {
  data: TechSpecCard;
}

const TechRequirementsBlock = ({ data }: SpecCardProps) => {
  const Icon = getTechRequirementsIcon(data.title);

  return (
    <Card size="small" className="spec-card">
      <Space align="center" size="small">
        <Icon />
        <h4 className="card-title">{data.title}</h4>
      </Space>
      <div className="card-content">
        {data.items.map((item, index) => (
          <div key={index} className="card-item">
            <span className="param-type">{item.name}:</span>
            <span className="value">{item.value}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default TechRequirementsBlock;
