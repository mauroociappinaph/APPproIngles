import React from 'react';
import { useAppStore } from '../../store/appStore';
import { BookOpenIcon, LearnIcon, PracticeIcon, ProgressIcon, CrosshairIcon } from './icons';

type View = 'learn' | 'practice' | 'progress';

const NavItem: React.FC<{
  view: View;
  label: string;
  icon: React.ReactNode;
  activeView: View;
  setView: (view: View) => void;
}> = ({ view, label, icon, activeView, setView }) => {
  const isActive = activeView === view;
  return (
    <button
      onClick={() => setView(view)}
      className={`flex flex-col sm:flex-row items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
          ? 'bg-blue-600/20 text-blue-300'
          : 'text-gray-300 hover:bg-gray-700/50'
      }`}
      aria-current={isActive ? 'page' : undefined}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
};


const TopNav: React.FC = () => {
    const { activeView, setView, isFocusModeActive, toggleFocusMode } = useAppStore();

    return (
        <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700/50 flex-shrink-0 z-20 relative">
            <div className="mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center md:hidden">
                        {/* Mobile sidebar toggle is handled in Sidebar component */}
                    </div>
                    <div className="flex items-center">
                        <div className="flex-shrink-0 text-white flex items-center gap-2">
                           <BookOpenIcon/>
                        </div>
                    </div>
                    <nav className="flex items-center space-x-2 sm:space-x-4">
                        <NavItem view="learn" label="Learn" icon={<LearnIcon />} activeView={activeView} setView={setView} />
                        <NavItem view="practice" label="Practice" icon={<PracticeIcon />} activeView={activeView} setView={setView} />
                        <NavItem view="progress" label="Progress" icon={<ProgressIcon />} activeView={activeView} setView={setView} />
                        <div className="h-6 w-px bg-gray-700"></div>
                        <button
                          onClick={toggleFocusMode}
                          className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                            isFocusModeActive
                              ? 'bg-blue-600/20 text-blue-300 ring-1 ring-blue-500'
                              : 'text-gray-300 hover:bg-gray-700/50'
                          }`}
                          aria-pressed={isFocusModeActive}
                          title="Toggle AI Focus Mode"
                        >
                          <CrosshairIcon />
                          <span className="hidden sm:inline">Focus Mode</span>
                        </button>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default TopNav;