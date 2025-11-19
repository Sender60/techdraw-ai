import { Button } from 'antd';
import { ShareAltOutlined } from '@ant-design/icons';

const ShareButton = () => {
  const handleDownload = () => {
    console.log('Поделиться');
  };

  return (
    <Button icon={<ShareAltOutlined />} onClick={handleDownload} block>
      Поделиться
    </Button>
  );
};

export default ShareButton;
