import React from 'react';
import { useCourseStore } from '../store/courseStore';
import { useChatStore } from '../store/chatStore';
import LessonCard from './LessonCard';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

const LessonSkeleton: React.FC = () => (
  <div className="bg-gray-800/70 border border-gray-700/50 rounded-xl shadow-2xl p-6 space-y-8 backdrop-blur-sm animate-pulse">
    <div className="h-8 bg-gray-700 rounded w-3/4"></div>
    <div className="space-y-4">
      <div className="h-4 bg-gray-700 rounded w-full"></div>
      <div className="h-4 bg-gray-700 rounded w-5/6"></div>
    </div>
    <div className="border-t border-gray-700/50 pt-6">
      <div className="h-6 bg-gray-700 rounded w-1/2 mb-4"></div>
      <div className="h-20 bg-gray-700/50 rounded-lg"></div>
    </div>
  </div>
);


const LessonViewer: React.FC = () => {
  const { 
    levels, 
    currentLevelIndex, 
    currentModuleIndex, 
    currentLessonIndex,
    currentLessonData,
    isLoadingLesson,
    prevLesson, 
    nextLesson 
  } = useCourseStore();
  const { setContext } = useChatStore();

  const level = levels[currentLevelIndex];
  const module = level.modules[currentModuleIndex];
  
  const isFirstLesson = currentLevelIndex === 0 && currentModuleIndex === 0 && currentLessonIndex === 0;
  const lastLevel = levels[levels.length - 1];
  const lastModule = lastLevel.modules[lastLevel.modules.length - 1];
  const isLastLesson = currentLevelIndex === levels.length - 1 && currentModuleIndex === lastLevel.modules.length - 1 && currentLessonIndex === lastModule.lessons.length - 1;

  React.useEffect(() => {
    if (currentLessonData) {
      const context = `The user is viewing lesson '${currentLessonData.title}' about '${currentLessonData.grammar.title}'. Key vocabulary includes: ${currentLessonData.vocabulary.map(v => v.item).join(', ')}.`;
      setContext(context);
    }
  }, [currentLessonData, setContext]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <span className="text-sm font-bold tracking-wider uppercase" style={{ color: level.color }}>
          {level.level} &mdash; {level.name}
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">{module.title}</h1>
        <p className="text-lg text-gray-400 mt-3 max-w-2xl">{module.objective}</p>
      </div>

      {isLoadingLesson || !currentLessonData ? <LessonSkeleton /> : <LessonCard lesson={currentLessonData} />}

      <div className="flex justify-between items-center mt-8">
        <button
          onClick={prevLesson}
          disabled={isFirstLesson || isLoadingLesson}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg shadow-md text-white font-semibold hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeftIcon />
          Previous
        </button>
        <span className="text-gray-400 text-sm">
          Lesson {currentLessonIndex + 1} of {module.lessons.length}
        </span>
        <button
          onClick={nextLesson}
          disabled={isLastLesson || isLoadingLesson}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-lg shadow-md text-white font-semibold hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Next
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
};

export default LessonViewer;