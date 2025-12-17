
import React, { useState } from 'react';
import { NavPage } from './types';
import Home from './components/Home';
import Bible from './components/Bible';
import Community from './components/Community';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<NavPage>(NavPage.HOME);

  const renderPage = () => {
    switch (currentPage) {
      case NavPage.HOME:
        return <Home onNavigate={setCurrentPage} />;
      case NavPage.BIBLE:
        return <Bible />;
      case NavPage.COMMUNITY:
        return <Community />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 overflow-hidden">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center shadow-lg shadow-amber-200">
            <span className="text-white font-bold text-xs italic">S&L</span>
          </div>
          <h1 className="text-lg font-bold tracking-tight text-slate-800">SALT & LIGHT</h1>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden border border-slate-300">
           <img src="https://picsum.photos/100/100?u=profile" alt="Profile" />
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-24">
        {renderPage()}
      </main>

      {/* Bottom Navigation */}
      <BottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
    </div>
  );
};

export default App;
