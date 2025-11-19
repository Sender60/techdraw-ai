import { Avatar, Space } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { useState } from 'react';
import { Logo, NoticeIcon } from '@/shared/ui/icons';

import './header.scss';

interface User {
  name: string;
  avatar: string | null;
}

export const Header = () => {
  const [activeTab, setActiveTab] = useState('Анализ чертежей');

  const user: User = {
    name: 'Иван Петров',
    avatar: null,
  };

  const tabs: string[] = ['Анализ чертежей', 'История проектов', 'Справочники', 'Настройки'];

  return (
    <div className="app-header">
      <div className="app-container">
        <div
          className="header-logo"
          onClick={() => {
            setActiveTab('Анализ чертежей');
            console.log('Роутер на главную страницу');
          }}>
          <Logo />
          <span className="app-name">TechDraw AI</span>
        </div>

        <div className="header-nav">
          <div className="nav-tabs">
            {tabs.map((tab) => (
              <div key={tab} className={`nav-tab ${activeTab === tab ? 'nav-tab--active' : ''}`} onClick={() => setActiveTab(tab)}>
                {tab}
              </div>
            ))}
          </div>
        </div>

        <div className="header-user">
          <Space size="middle">
            <NoticeIcon />
            <Avatar size="default" icon={<UserOutlined />} src={user.avatar} />
            <span className="user-name">{user.name}</span>
          </Space>
        </div>
      </div>
    </div>
  );
};
