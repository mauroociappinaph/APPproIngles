import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { courseManifest } from '../data/manifest';
import { getLessonByPath } from '../services/courseService';
import { Level, Lesson } from '../types';

interface CourseState {
  levels: Level[];
  currentLevelIndex: number;
  currentModuleIndex: number;
  currentLessonIndex: number;
  currentLessonData: Lesson | null;
  isLoadingLesson: boolean;
  selectLesson: (levelIndex: number, moduleIndex: number, lessonIndex: number) => Promise<void>;
  nextLesson: () => Promise<void>;
  prevLesson: () => Promise<void>;
}

export const useCourseStore = create<CourseState>()(
  persist(
    (set, get) => ({
      levels: courseManifest,
      currentLevelIndex: 0,
      currentModuleIndex: 0,
      currentLessonIndex: 0,
      currentLessonData: null,
      isLoadingLesson: true,
      selectLesson: async (levelIndex, moduleIndex, lessonIndex) => {
        // Prevent re-loading if the lesson is already selected and loaded
        const { currentLevelIndex, currentModuleIndex, currentLessonIndex, isLoadingLesson, currentLessonData } = get();
        if (
          !isLoadingLesson && 
          currentLessonData &&
          levelIndex === currentLevelIndex &&
          moduleIndex === currentModuleIndex &&
          lessonIndex === currentLessonIndex
        ) {
          return;
        }

        set({ 
          isLoadingLesson: true, 
          currentLevelIndex: levelIndex, 
          currentModuleIndex: moduleIndex, 
          currentLessonIndex: lessonIndex 
        });
        try {
          const lessonPath = courseManifest[levelIndex]?.modules[moduleIndex]?.lessons[lessonIndex]?.path;
          if (!lessonPath) throw new Error("Lesson path not found");
          const lessonData = await getLessonByPath(lessonPath);
          set({ currentLessonData: lessonData, isLoadingLesson: false });
        } catch (error) {
          console.error("Failed to load lesson:", error);
          set({ isLoadingLesson: false, currentLessonData: null }); // Handle error case
        }
      },
      nextLesson: async () => {
        const { levels, currentLevelIndex, currentModuleIndex, currentLessonIndex } = get();
        const currentModule = levels[currentLevelIndex].modules[currentModuleIndex];
        if (currentLessonIndex < currentModule.lessons.length - 1) {
          await get().selectLesson(currentLevelIndex, currentModuleIndex, currentLessonIndex + 1);
        } else {
          const currentLevel = levels[currentLevelIndex];
          if (currentModuleIndex < currentLevel.modules.length - 1) {
            await get().selectLesson(currentLevelIndex, currentModuleIndex + 1, 0);
          } else if (currentLevelIndex < levels.length - 1) {
            await get().selectLesson(currentLevelIndex + 1, 0, 0);
          }
        }
      },
      prevLesson: async () => {
        const { levels, currentLevelIndex, currentModuleIndex, currentLessonIndex } = get();
        if (currentLessonIndex > 0) {
          await get().selectLesson(currentLevelIndex, currentModuleIndex, currentLessonIndex - 1);
        } else {
          if (currentModuleIndex > 0) {
            const prevModule = levels[currentLevelIndex].modules[currentModuleIndex - 1];
            await get().selectLesson(currentLevelIndex, currentModuleIndex - 1, prevModule.lessons.length - 1);
          } else if (currentLevelIndex > 0) {
            const prevLevel = levels[currentLevelIndex - 1];
            const lastModuleOfPrevLevel = prevLevel.modules[prevLevel.modules.length - 1];
            await get().selectLesson(
              currentLevelIndex - 1,
              prevLevel.modules.length - 1,
              lastModuleOfPrevLevel.lessons.length - 1
            );
          }
        }
      },
    }),
    {
      name: 'tech-english-pro-course-storage', // name for the storage item
      // Only persist the indices, not the entire course manifest or lesson data
      partialize: (state) => ({
        currentLevelIndex: state.currentLevelIndex,
        currentModuleIndex: state.currentModuleIndex,
        currentLessonIndex: state.currentLessonIndex,
      }),
    }
  )
);