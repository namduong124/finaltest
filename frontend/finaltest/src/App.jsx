import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { UserOutlined, DeploymentUnitOutlined } from '@ant-design/icons';
import TeacherPage from './pages/TeacherPage';
import PositionPage from './pages/PositionPage';

const { Header, Content, Sider } = Layout;

const App = () => {
  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider breakpoint="lg" collapsedWidth="0">
          <div style={{ height: 32, margin: 16, background: 'rgba(255, 255, 255, 0.2)', color: 'white', textAlign: 'center', lineHeight: '32px' }}>
            QUẢN LÝ GIÁO VIÊN
          </div>
          <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']}>
            <Menu.Item key="1" icon={<UserOutlined />}>
              <Link to="/">Danh sách Giáo viên</Link>
            </Menu.Item>
            <Menu.Item key="2" icon={<DeploymentUnitOutlined />}>
              <Link to="/positions">Vị trí công tác</Link>
            </Menu.Item>
          </Menu>
        </Sider>

        <Layout>
          <Header style={{ background: '#fff', padding: 0, paddingLeft: 20, fontWeight: 'bold' }}>
            HỆ THỐNG QUẢN LÝ TRƯỜNG HỌC
          </Header>

          <Content style={{ margin: '24px 16px 0' }}>
            <div style={{ padding: 24, minHeight: 360, background: '#fff' }}>
              <Routes>
                <Route path="/" element={<TeacherPage />} />
                <Route path="/positions" element={<PositionPage />} />
              </Routes>
            </div>
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
};

export default App;