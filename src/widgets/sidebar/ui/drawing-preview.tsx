import { Card, Image } from 'antd';
import { FullScreenIcon } from '@/shared/ui/icons';

import './drawing-preview.scss';

const DrawingPreview = () => {
  const handleExpandClick = () => {
    console.log('Фулл скрин');
  };

  return (
    <Card className="drawing-preview-card">
      <h3 className="drawing-title">Исходный чертёж</h3>

      <div className="drawing-image-container" onClick={handleExpandClick}>
        <Image src="/drawing-preview.jpg" alt="Исходный чертёж" preview={false} className="drawing-image" />
        <div className="drawing-image-container__expand">
          <FullScreenIcon />
        </div>
      </div>

      <div className="drawing-metadata">
        <div className="metadata-item">
          <span className="metadata-label">Размер:</span>
          <span className="metadata-value">2.4 МБ</span>
        </div>

        <div className="metadata-item">
          <span className="metadata-label">Разрешение:</span>
          <span className="metadata-value">1920x1080 px</span>
        </div>

        <div className="metadata-item">
          <span className="metadata-label">Масштаб:</span>
          <span className="metadata-value">1:1</span>
        </div>
      </div>
    </Card>
  );
};

export default DrawingPreview;
