import React, { useState, useEffect } from 'react';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { DeviceSettingsModal } from './components/common/DeviceSettingsModal';
import { LandingPage } from './pages/LandingPage';
import { ScanPage } from './pages/ScanPage';
import { ResultPage } from './pages/ResultPage';
import { HistoryPage } from './pages/HistoryPage';
import { AboutPage } from './pages/AboutPage';

export function App() {
  const getInitialRoute = () => {
    const hash = window.location.hash.replace('#', '');
    const valid = ['landing', 'scan', 'result', 'history', 'about'];
    return valid.includes(hash) ? hash : 'landing';
  };

  const [activeRoute, setActiveRoute] = useState(getInitialRoute);
  const [currentScanResult, setCurrentScanResult] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [configVersion, setConfigVersion] = useState(0);

  const handleNavigate = (route) => {
    setActiveRoute(route);
    window.location.hash = route;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['landing', 'scan', 'result', 'history', 'about'].includes(hash)) {
        setActiveRoute(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleScanComplete = (scanRecord) => {
    setCurrentScanResult(scanRecord);
    handleNavigate('result');
  };

  const handleSelectHistoryScan = (scanRecord) => {
    setCurrentScanResult(scanRecord);
    handleNavigate('result');
  };

  return (
    <div className="min-h-screen bg-[#ACBCC3] bg-grain text-[#23231A] flex flex-col font-sans selection:bg-[#949D6A] selection:text-[#23231A]">
      {/* Top Header */}
      <Header
        activeRoute={activeRoute}
        onNavigate={handleNavigate}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main Page Content */}
      <main className="flex-1 w-full">
        {activeRoute === 'landing' && <LandingPage onNavigate={handleNavigate} />}
        {activeRoute === 'scan' && (
          <ScanPage
            key={configVersion}
            onScanComplete={handleScanComplete}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        )}
        {activeRoute === 'result' && (
          <ResultPage
            scan={currentScanResult}
            onRetakeScan={() => handleNavigate('scan')}
            onNavigate={handleNavigate}
          />
        )}
        {activeRoute === 'history' && (
          <HistoryPage
            onSelectScan={handleSelectHistoryScan}
            onStartScan={() => handleNavigate('scan')}
          />
        )}
        {activeRoute === 'about' && <AboutPage />}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} onOpenSettings={() => setIsSettingsOpen(true)} />

      {/* Device & Hardware Settings Modal */}
      <DeviceSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onConfigSaved={() => setConfigVersion((v) => v + 1)}
      />
    </div>
  );
}

export default App;
