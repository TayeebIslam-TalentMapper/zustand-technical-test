import { Layout, Menu, Typography } from 'antd'
import { TeamOutlined, SearchOutlined, DashboardOutlined, BulbOutlined } from '@ant-design/icons'
import { Outlet, useRouter, useRouterState } from '@tanstack/react-router'
import useUIStore from './store/uiStore'
import useThemeStore from './store/themeStore'


const { Header, Content, Sider } = Layout;
const { Title } = Typography;

function App() {
  const sidebarCollapsed = useUIStore(state => state.sidebarCollapsed);
  const toggleSidebar = useUIStore(state => state.toggleSidebar);
  const theme = useThemeStore(state => state.theme);
  const toggleTheme = useThemeStore(state => state.toggleTheme);
  const router = useRouter();
  const { location } = useRouterState();

  const menuItems = [
    {
      key: '/',
      icon: <TeamOutlined />,
      label: 'Employees',
    },
    {
      key: '/skills',
      icon: <SearchOutlined />,
      label: 'Skills',
    },
    {
      key: '/readiness',
      icon: <DashboardOutlined />,
      label: 'Readiness',
    },
    {
      key: '/cachetest',
      icon: <DashboardOutlined />,
      label: 'Cache Test',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh', background: theme === 'dark' ? '#141414' : '#f0f2f5' }}>
      <Header style={{ background: theme === 'dark' ? '#141414' : '#001529', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Title level={3} style={{ color: 'white', margin: '16px 0' }}>
            Skills Matrix Dashboard
          </Title>
        </div>
      </Header>
      <Layout>
        <Sider collapsible collapsed={sidebarCollapsed} onCollapse={toggleSidebar} width={200} style={{ background: theme === 'dark' ? '#222' : '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', padding: '16px 0', justifyContent: 'center' }}>
            <button
              onClick={toggleTheme}
              style={{
                background: theme === 'dark' ? '#222' : '#fff',
                color: theme === 'dark' ? '#fff' : '#222',
                border: '1px solid #888',
                borderRadius: 4,
                cursor: 'pointer',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 16px',
              }}
            >
              <BulbOutlined style={{ fontSize: 18, marginRight: sidebarCollapsed ? 0 : 8 }} />
              {!sidebarCollapsed && (theme === 'dark' ? 'Light Mode' : 'Dark Mode')}
            </button>
          </div>
          <Menu
            mode="inline"
            selectedKeys={[location.pathname === '/' ? '/' : location.pathname]}
            style={{ height: '100%', borderRight: 0 }}
            items={menuItems}
            onClick={({ key }) => router.navigate({ to: key })}
          />
        </Sider>
        <Layout style={{ padding: '24px' }}>
          <Content
            style={{
              background: theme === 'dark' ? '#222' : '#fff',
              padding: 24,
              margin: 0,
              minHeight: 280,
            }}
          >
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </Layout>
  )
}

export default App
