import React, { Suspense, useEffect, useRef } from 'react';
import Sidebar from './components/Sidebar';
import Chatbot from './components/Chatbot';
import TopNav from './components/TopNav';
import FocusMode from './components/FocusMode';
import { useAppStore } from './store/appStore';
import { useCourseStore } from './store/courseStore';
import LoadingSpinner from './components/LoadingSpinner';

const LazyLessonViewer = React.lazy(() => import('./components/LessonViewer'));
const LazyPracticeHub = React.lazy(() => import('./components/PracticeHub'));
const LazyProgressDashboard = React.lazy(() => import('./components/ProgressDashboard'));

const App: React.FC = () => {
  const { activeView, isFocusModeActive } = useAppStore();
  const { 
    selectLesson, 
    currentLevelIndex, 
    currentModuleIndex, 
    currentLessonIndex,
  } = useCourseStore();

  const isInitialLoad = useRef(true);

  useEffect(() => {
    // On initial app load, select the lesson stored in the persisted state.
    // This allows the user to return to where they left off.
    if (isInitialLoad.current) {
      selectLesson(currentLevelIndex, currentModuleIndex, currentLessonIndex);
      isInitialLoad.current = false;
    }
  }, [selectLesson, currentLevelIndex, currentModuleIndex, currentLessonIndex]);

  const renderActiveView = () => {
    switch (activeView) {
      case 'practice':
        return <LazyPracticeHub />;
      case 'progress':
        return <LazyProgressDashboard />;
      case 'learn':
      default:
        return <LazyLessonViewer />;
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-950/50 text-gray-100 font-sans">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          <Suspense fallback={<div className="flex justify-center items-center h-full"><LoadingSpinner className="h-16 w-16 border-b-2 border-blue-500" /></div>}>
            {renderActiveView()}
          </Suspense>
        </main>
      </div>
      <Chatbot />
      {isFocusModeActive && <FocusMode />}
    </div>
  );
};

export default App;