
import React from 'react';

interface HeaderProps {
  onToggleHistory: () => void;
  historyCount: number;
}

const Header: React.FC<HeaderProps> = ({ onToggleHistory, historyCount }) => {
  return (
    <header className="sticky top-0 z-40 w-full math-glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-xl text-white">
            <i className="fas fa-calculator text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 leading-none">Maths Mitra</h1>
            <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Smart AI Study Helper</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={onToggleHistory}
            className="relative flex items-center gap-2 px-3 py-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors group"
          >
            <i className="fas fa-history"></i>
            <span className="hidden sm:inline font-medium">History</span>
            {historyCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {historyCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
