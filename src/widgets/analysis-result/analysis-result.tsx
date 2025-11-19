import { Card, Typography } from 'antd';
import { SuccessIcon } from '@/shared/ui/icons';

import './analysis-result.scss';

const { Text, Title } = Typography;

const AnalysisResult = () => {
  return (
    <Card className="analysis-result-card">
      <div className="analysis-result-content">
        <SuccessIcon />

        <div className="analysis-info">
          <Title level={5} className="analysis-title">
            Анализ завершён успешно
          </Title>
          <Text type="secondary" className="analysis-details">
            Файл: detalj... • Обработан 15 января 2024, 14:32
          </Text>
        </div>

        <div className="analysis-metrics">
          <div className="metric-item">
            <Text type="secondary" className="metric-label">
              Время обработки
            </Text>
            <Text strong className="metric-value">
              3:42 мин
            </Text>
          </div>

          <div className="metric-separator"></div>

          <div className="metric-item">
            <Text type="secondary" className="metric-label">
              Точность распознавания
            </Text>
            <Text strong className="metric-value accuracy-value">
              94.8%
            </Text>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default AnalysisResult;
