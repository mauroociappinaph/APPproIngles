import React, { useState, useMemo, useEffect } from 'react';
import { useCourseStore } from '../store/courseStore';
import { useAppStore } from '../store/appStore';
import { SearchIcon, ChevronDownIcon } from './icons';
import { Level, Module, Lesson, LessonDifficulty } from '../types';

const Sidebar: React.FC = () => {
  const { levels, currentLevelIndex, currentModuleIndex, currentLessonIndex, selectLesson } = useCourseStore();
  const { activeView } = useAppStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | LessonDifficulty>('All');
  
  const [expandedItems, setExpandedItems] = useState<{ [key: string]: boolean }>({
    [`level-${currentLevelIndex}`]: true,
    [`module-${currentLevelIndex}-${currentModuleIndex}`]: true,
  });

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  const toggleItem = (id: string) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    if (isSidebarOpen && window.innerWidth < 768) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isSidebarOpen]);

  useEffect(() => {
    const levelId = `level-${currentLevelIndex}`;
    const moduleId = `module-${currentLevelIndex}-${currentModuleIndex}`;
    // When the current lesson changes, ensure its corresponding
    // level and module are expanded in the sidebar.
    // `expandedItems` was removed from the dependency array to fix a bug
    // where the user could not collapse the currently active level.
    setExpandedItems(prev => ({
      ...prev,
      [levelId]: true,
      [moduleId]: true,
    }));
  }, [currentLevelIndex, currentModuleIndex]);
  
  const allLessons = useMemo(() => {
    const lessons: { levelIdx: number; moduleIdx: number; lessonIdx: number; lesson: Lesson; module: Module; level: Level }[] = [];
    levels.forEach((level, levelIdx) => {
        level.modules.forEach((module, moduleIdx) => {
            (module.lessons as Lesson[]).forEach((lesson, lessonIdx) => {
                lessons.push({ levelIdx, moduleIdx, lessonIdx, lesson, module, level });
            });
        });
    });
    return lessons;
  }, [levels]);

  const filteredLessons = useMemo(() => {
    if (!debouncedSearchTerm) return [];
    const lowercasedFilter = debouncedSearchTerm.toLowerCase();
    return allLessons.filter(({ lesson, module, level }) =>
      (difficultyFilter === 'All' || lesson.difficulty === difficultyFilter) &&
      (lesson.title.toLowerCase().includes(lowercasedFilter) ||
      module.title.toLowerCase().includes(lowercasedFilter) ||
      level.name.toLowerCase().includes(lowercasedFilter))
    );
  }, [debouncedSearchTerm, allLessons, difficultyFilter]);

  const handleSelectLesson = (levelIdx: number, moduleIdx: number, lessonIdx: number) => {
    selectLesson(levelIdx, moduleIdx, lessonIdx);
    setSearchTerm('');
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const { key } = e;
    const container = e.currentTarget;

    // We are only interested in navigation keys
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) {
        return;
    }

    const focusableElements = Array.from(
        container.querySelectorAll('input, button')
    ) as HTMLElement[];


    if (focusableElements.length === 0) return;

    const currentIndex = focusableElements.findIndex(el => el === document.activeElement);

    e.preventDefault(); // Prevent default browser action (like scrolling) for all nav keys

    let nextIndex = -1;

    switch (key) {
        case 'ArrowDown':
            nextIndex = currentIndex >= 0 ? (currentIndex + 1) % focusableElements.length : 0;
            break;
        case 'ArrowUp':
            nextIndex = currentIndex > 0 ? currentIndex - 1 : focusableElements.length - 1;
            break;
        case 'Home':
            nextIndex = 0;
            break;
        case 'End':
            nextIndex = focusableElements.length - 1;
            break;
    }

    if (nextIndex !== -1) {
        const elementToFocus = focusableElements[nextIndex];
        elementToFocus.focus();
        // Ensure the newly focused element is visible within the scrollable area
        elementToFocus.scrollIntoView({ block: 'nearest' });
    }
  };


  const sidebarClasses = `
    fixed md:relative z-20 w-80 h-full bg-gray-900/80 backdrop-blur-sm 
    border-r border-gray-700/50 flex flex-col transition-transform duration-300 ease-in-out
    ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
    md:translate-x-0
    ${activeView !== 'learn' ? 'hidden md:flex' : 'flex'}
  `;

  return (
    <>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-10 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
        className={`fixed top-4 left-4 z-30 p-2 bg-gray-800 rounded-md md:hidden ${activeView !== 'learn' ? 'hidden' : ''}`}
        aria-label="Toggle sidebar"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <aside className={sidebarClasses} onKeyDown={handleKeyDown}>
        <div className="p-4 border-b border-gray-700/50">
          <div className="relative">
            <input
              type="text"
              placeholder="Search lessons..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
            />
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>
          <div className="mt-2">
            <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value as 'All' | LessonDifficulty)}
                className="w-full pl-3 pr-8 py-1.5 bg-gray-800 border border-gray-600 rounded-lg text-sm text-gray-300 focus:ring-2 focus:ring-blue-500"
            >
                <option value="All">All Difficulties</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {debouncedSearchTerm ? (
            <div className="p-2">
              <h3 className="text-xs font-semibold uppercase text-gray-400 px-2 pt-2">Search Results</h3>
               {filteredLessons.length > 0 ? (
                <ul>
                  {filteredLessons.map(({ levelIdx, moduleIdx, lessonIdx, lesson, level }) => (
                    <li key={`${levelIdx}-${moduleIdx}-${lessonIdx}`}>
                      <button 
                        onClick={() => handleSelectLesson(levelIdx, moduleIdx, lessonIdx)}
                        className="w-full text-left text-sm px-3 py-2 my-1 rounded-md bg-gray-800/50 hover:bg-blue-600/30"
                      >
                         <span className="font-semibold block" style={{color: level.color}}>{lesson.title}</span>
                         <span className="text-xs text-gray-400 block">{level.name} &gt; {levels[levelIdx].modules[moduleIdx].title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500 px-3 py-4">No lessons found.</p>
              )}
            </div>
          ) : (
            <nav className="p-2">
              {levels.map((level, levelIdx) => (
                <div key={levelIdx} className="mb-2">
                  <button onClick={() => toggleItem(`level-${levelIdx}`)} className="w-full flex justify-between items-center px-3 py-2 text-left rounded-md hover:bg-gray-700/50">
                    <span className="font-bold text-lg" style={{ color: level.color }}>{level.name}</span>
                    {/* FIX: Add size classes to prevent visual bug after fixing component props */}
                    <ChevronDownIcon className={`transition-transform h-5 w-5 ${expandedItems[`level-${levelIdx}`] ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedItems[`level-${levelIdx}`] && (
                    <div className="pl-3 mt-1 space-y-1">
                      {level.modules.map((module, moduleIdx) => (
                        <div key={moduleIdx}>
                          <button onClick={() => toggleItem(`module-${levelIdx}-${moduleIdx}`)} className="w-full flex justify-between items-center px-2 py-2 text-left rounded-md hover:bg-gray-700/50">
                            <span className="font-semibold text-gray-300">{module.title}</span>
                            <ChevronDownIcon className={`transition-transform h-4 w-4 ${expandedItems[`module-${levelIdx}-${moduleIdx}`] ? 'rotate-180' : ''}`} />
                          </button>
                          {expandedItems[`module-${levelIdx}-${moduleIdx}`] && (
                            <ul className="pl-3 mt-1 border-l-2 border-gray-700">
                              {module.lessons.map((lesson, lessonIdx) => {
                                const isActive = levelIdx === currentLevelIndex && moduleIdx === currentModuleIndex && lessonIdx === currentLessonIndex;
                                return (
                                  <li key={lessonIdx}>
                                    <button 
                                      onClick={() => handleSelectLesson(levelIdx, moduleIdx, lessonIdx)}
                                      className={`w-full text-left text-sm px-3 py-2 rounded-md transition-colors ${
                                        isActive
                                          ? 'bg-blue-600/30 text-white font-semibold'
                                          : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                                      }`}
                                    >
                                      {lesson.title}
                                    </button>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;