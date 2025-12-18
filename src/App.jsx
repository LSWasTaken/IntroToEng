import React, { useState } from 'react';
import Layout from './components/Layout';
import HomeDashboard from './components/HomeDashboard';
import NotificationCenter from './components/NotificationCenter';
import Archive from './components/Archive';
import BroadcastView from './components/BroadcastView';
import Settings from './components/Settings';
import SplashScreen from './components/SplashScreen';
import LoginSelector from './components/LoginSelector';
import { useApp } from './context/AppContext';

function App() {
  const { userRole } = useApp();
  const [activeTab, setActiveTab] = useState('home');
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  if (!userRole) {
    return <LoginSelector />;
  }

  // Route Protection: Prevent Students from accessing Admin
  if (activeTab === 'broadcast' && userRole === 'student') {
    setActiveTab('home');
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeDashboard />;
      case 'notifications':
        return <NotificationCenter />;
      case 'archive':
        return <Archive />;
      case 'broadcast':
        return <BroadcastView />;
      case 'settings':
        return <Settings />;
      default:
        return <HomeDashboard />;
    }
  };

  return (
    <Layout currentTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

export default App;
