import { Card, Space } from 'antd';
import DownloadButton from '@/features/file-download/download-button';
import PrintButton from '@/features/file-print/print-button';
import ShareButton from '@/features/file-share/share-button';

import './actions.scss';

const Actions = () => {
  return (
    <Card className="download-actions-card">
      <h3 className="actions-title">Быстрые действия</h3>

      <Space direction="vertical" style={{ width: '100%' }}>
        <DownloadButton />
        <PrintButton />
        <ShareButton />
      </Space>
    </Card>
  );
};

export default Actions;
