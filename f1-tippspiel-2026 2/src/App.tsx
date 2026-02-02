import React, { useState, useEffect } from 'react';
import { User } from './types';
import { getCurrentUser, logoutUser } from './services/storage';
import Auth from './components/Auth';
import Layout from './components/Layout';
import RaceList from './components/RaceList';
import Ranking from './components/Ranking';
import Archive from './components/Archive';
import Profile from './components/Profile';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<'RACES' | 'RANKING' | 'ARCHIVE' | 'PROFILE'>('RACES');

  useEffect(() => {
    const stored = getCurrentUser();
    if (stored) {
      setUser(stored);
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    setActiveTab('RACES');
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'RACES': return <RaceList user={user} />;
      case 'RANKING': return <Ranking />;
      case 'ARCHIVE': return <Archive user={user} />;
      case 'PROFILE': return <Profile user={user} onLogout={handleLogout} />;
      default: return <RaceList user={user} />;
    }
  };

  return ( 
	<Layout activeTab={activeTab} onTabChange={setActiveTab} 
	userRole={user.role}> {renderContent()} </Layout> 
	);

}
