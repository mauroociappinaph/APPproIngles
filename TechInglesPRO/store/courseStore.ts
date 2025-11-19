import { create } from "zustand"
import { courseManifest } from "../data/manifest"
import { getLessonByPath } from "../services/courseService"
import {
  getNextPosition,
  getPrevPosition,
  NavigationPosition,
} from "../utils/navigationHelpers"
import { Level, LoadingState } from "../types"

// =====================================================
// COURSE STORE - Zustand Implementation
// =====================================================

interface CourseState {
  // Core data (read-only)
  levels: Level[]

  // Navigation state
  navigation: NavigationPosition

  // Lesson content (volatile)Global IT Accent Lab
  lesson: LoadingState

  // Actions
  selectLesson: (
    _levelIndex: number,
    _moduleIndex: number,
    _lessonIndex: number,
  ) => Promise<void>
  nextLesson: () => Promise<void>
  prevLesson: () => Promise<void>
  resetLoadingState: () => void
}

// =====================================================
// ZUSTAND STORE - Global State
// =====================================================
export const useCourseStore = create<CourseState>((set, get) => ({
  // Read-only data
  levels: courseManifest,

  // Navigation state (we'll persist this separately)
  navigation: (() => {
    // Load from localStorage on initialization
    const stored = localStorage.getItem("techenglish-course-navigation")
    return stored
      ? JSON.parse(stored)
      : { levelIndex: 0, moduleIndex: 0, lessonIndex: 0 }
  })(),

  // Lesson state
  lesson: { status: "idle" },

  // =====================================================
  // ACTIONS
  // =====================================================
  resetLoadingState: () => {
    set({ lesson: { status: "idle" } })
  },

  selectLesson: async (levelIndex, moduleIndex, lessonIndex) => {
    const state = get()

    if (state.lesson.status === "loading") {
      const now = Date.now()
      const loadingTime = now - state.lesson.startTime
      if (loadingTime > 5000) {
        set({ lesson: { status: "idle" } })
      } else {
        return
      }
    }

    // Update navigation state
    if (
      levelIndex !== state.navigation.levelIndex ||
      moduleIndex !== state.navigation.moduleIndex ||
      lessonIndex !== state.navigation.lessonIndex
    ) {
      const newNavigation = {
        levelIndex,
        moduleIndex,
        lessonIndex,
      }
      // Persist navigation to localStorage
      localStorage.setItem(
        "techenglish-course-navigation",
        JSON.stringify(newNavigation),
      )
      set({ navigation: newNavigation })
    }

    // Set loading state
    set({ lesson: { status: "loading", startTime: Date.now() } })

    try {
      // Use lesson path from manifest directly
      const lesson =
        state.levels[levelIndex]?.modules[moduleIndex]?.lessons[lessonIndex]
      const lessonPath = lesson?.path

      if (!lessonPath) {
        throw new Error("Lesson path not found in manifest")
      }

      const lessonData = await getLessonByPath(lessonPath)

      // Update lesson data
      set({ lesson: { status: "success", data: lessonData } })
    } catch (error) {
      console.error("Failed to load lesson:", error)
      // Reset on error
      set({
        lesson: { status: "error", error: error as Error, canRetry: true },
      })
    }
  },

  nextLesson: async () => {
    const state = get()
    const nextPos = getNextPosition(state.levels, {
      level: state.navigation.levelIndex,
      module: state.navigation.moduleIndex,
      lesson: state.navigation.lessonIndex,
    })

    if (nextPos) {
      await state.selectLesson(nextPos.level, nextPos.module, nextPos.lesson)
    }
  },

  prevLesson: async () => {
    const state = get()
    const prevPos = getPrevPosition(state.levels, {
      level: state.navigation.levelIndex,
      module: state.navigation.moduleIndex,
      lesson: state.navigation.lessonIndex,
    })

    if (prevPos) {
      await state.selectLesson(prevPos.level, prevPos.module, prevPos.lesson)
    }
  },
}))

// =====================================================
// SELECTORS - For optimized component subscriptions
// =====================================================
export const useLessonData = () =>
  useCourseStore((state) =>
    state.lesson.status === "success" ? state.lesson.data : null,
  )

export const useIsLoadingLesson = () =>
  useCourseStore((state) => state.lesson.status === "loading")

export const useNavigation = () => useCourseStore((state) => state.navigation)
