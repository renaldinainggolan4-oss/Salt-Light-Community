
import React from 'react';
import { NavPage } from '../types';
import { Home, Book, Users } from 'lucide-react';

interface BottomNavProps {
  currentPage: NavPage;
  setCurrentPage: (page: NavPage) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: NavPage.HOME, label: 'Home', icon: Home },
    { id: NavPage.BIBLE, label: 'Alkitab', icon: Book },
    { id: NavPage.COMMUNITY, label: 'Community', icon: Users },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-slate-200 px-4 pt-2 pb-6 flex justify-around items-center z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setCurrentPage(item.id)}
          className={`flex flex-col items-center gap-1 transition-all duration-200 ${
            currentPage === item.id ? 'text-amber-500 scale-110' : 'text-slate-400'
          }`}
        >
          <item.icon size={24} strokeWidth={currentPage === item.id ? 2.5 : 2} />
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
