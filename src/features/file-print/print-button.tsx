import { Button } from 'antd';
import { PrinterOutlined } from '@ant-design/icons';

const DownloadButton = () => {
  const handleDownload = () => {
    console.log('Печать');
  };

  return (
    <Button icon={<PrinterOutlined />} onClick={handleDownload} block>
      Печать
    </Button>
  );
};

export default DownloadButton;
