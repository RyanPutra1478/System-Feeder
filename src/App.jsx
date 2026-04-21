import React, { useState, useEffect } from 'react';
import { Home, Calendar, History as HistoryIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from './components/Dashboard';
import Schedules from './components/Schedules';
import History from './components/History';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [feedingLogs, setFeedingLogs] = useState(() => {
    const saved = localStorage.getItem('feedingLogs');
    return saved ? JSON.parse(saved) : [
      { id: 1, time: '2026-04-07 08:00', type: 'Scheduled', status: 'Success' },
      { id: 2, time: '2026-04-06 18:30', type: 'Manual', status: 'Success' },
      { id: 3, time: '2026-04-06 08:00', type: 'Scheduled', status: 'Success' },
      { id: 4, time: '2026-04-05 17:15', type: 'Manual', status: 'Success' }
    ];
  });

  const [schedules, setSchedules] = useState(() => {
    const saved = localStorage.getItem('schedules');
    return saved ? JSON.parse(saved) : [
      { id: 1, time: '08:00', active: true, label: 'Morning Feed', days: 'Every Day' },
      { id: 2, time: '12:30', active: false, label: 'Noon Feed', days: 'Mon, Wed, Fri' },
      { id: 3, time: '17:00', active: true, label: 'Evening Feed', days: 'Every Day' }
    ];
  });

  useEffect(() => {
    localStorage.setItem('feedingLogs', JSON.stringify(feedingLogs));
  }, [feedingLogs]);

  useEffect(() => {
    localStorage.setItem('schedules', JSON.stringify(schedules));
  }, [schedules]);

  const addLog = (type) => {
    const newLog = {
      id: Date.now(),
      time: new Date().toLocaleString('id-ID', { 
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit' 
      }),
      type,
      status: 'Success'
    };
    setFeedingLogs([newLog, ...feedingLogs]);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onFeed={() => addLog('Manual')} />;
      case 'schedules':
        return <Schedules schedules={schedules} setSchedules={setSchedules} />;
      case 'history':
        return <History logs={feedingLogs} />;
      default:
        return <Dashboard onFeed={() => addLog('Manual')} />;
    }
  };

  const tabs = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'schedules', icon: Calendar, label: 'Schedule' },
    { id: 'history', icon: HistoryIcon, label: 'History' }
  ];

  return (
    <>
      <div className="app-bg" />
      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <div>
            <h1>SmartFeeder</h1>
            <p className="subtitle">Fish Monitoring System</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="main-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        <nav className="bottom-nav">
          <div className="bottom-nav-inner">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`nav-btn ${isActive ? 'active' : ''}`}
                  aria-label={tab.label}
                >
                  <Icon size={22} />
                  <span className="nav-label">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </>
  );
}

export default App;
