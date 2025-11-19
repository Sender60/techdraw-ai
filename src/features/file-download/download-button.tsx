import { Button } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';

const DownloadButton = () => {
  const handleDownload = () => {
    console.log('Скачать PDF');
  };

  return (
    <Button type="primary" icon={<DownloadOutlined />} onClick={handleDownload} block>
      Скачать отчет
    </Button>
  );
};

export default DownloadButton;
