import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { LandingPage, Dashboard, Marketplace } from './components/Views';
import { AIStudio } from './components/AIStudio';
import { Profile } from './components/Profile';
import { Messages } from './components/Messages';
import { Wallet } from './components/Wallet';
import { Education } from './components/Education';
import { Settings } from './components/Settings';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LANDING);

  if (currentView === View.LANDING) {
    return <LandingPage onEnter={() => setCurrentView(View.DASHBOARD)} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard setView={setCurrentView} />;
      case View.MARKETPLACE:
        return <Marketplace />;
      case View.AI_STUDIO:
        return <AIStudio />;
      case View.PROFILE:
        return <Profile />;
      case View.MESSAGES:
        return <Messages />;
      case View.WALLET:
        return <Wallet />;
      case View.EDUCATION:
        return <Education />;
      case View.SETTINGS:
        return <Settings />;
      default:
        return <Dashboard setView={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} setView={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
