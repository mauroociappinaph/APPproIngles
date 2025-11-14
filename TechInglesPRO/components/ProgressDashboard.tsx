import React from 'react';
import { ProgressIcon } from './icons';
import { useChatStore } from '../../store/chatStore';

const ProgressDashboard: React.FC = () => {
  const { setContext } = useChatStore();

  React.useEffect(() => {
    setContext('The user is viewing their progress dashboard.');
  }, [setContext]);

  return (
    <div className="max-w-4xl mx-auto flex flex-col items-center justify-center h-full text-center">
      <div className="bg-gray-800/70 border border-gray-700/50 rounded-xl shadow-2xl p-8 backdrop-blur-sm">
        <div className="flex justify-center mb-4">
            <ProgressIcon />
        </div>
        <h1 className="text-3xl font-bold text-white">Track Your Progress</h1>
        <p className="text-lg text-gray-400 mt-3 max-w-xl">
          This feature is coming soon! You'll be able to see your completed lessons, practice scores, and learning streaks right here.
        </p>
        <div className="mt-6 w-full bg-gray-700 rounded-full h-2.5">
          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: '15%' }}></div>
        </div>
        <p className="text-sm text-gray-500 mt-2">Feature development in progress...</p>
      </div>
    </div>
  );
};

export default ProgressDashboard;