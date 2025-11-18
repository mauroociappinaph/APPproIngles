import { create } from "zustand"
import { courseManifest } from "../data/manifest"
import { getLessonByPath } from "../services/courseService"
import { getNextPosition, getPrevPosition } from "../utils/navigationHelpers"
import { Level, Lesson } from "../types"

// =====================================================
// COURSE STORE - Zustand Implementation
// =====================================================

interface LessonState {
  data: Lesson | null
  isLoading: boolean
  loadingStartTime: number | null
}

interface NavigationState {
  levelIndex: number
  moduleIndex: number
  lessonIndex: number
}

interface CourseState {
  // Core data (read-only)
  levels: Level[]

  // Navigation state
  navigation: NavigationState

  // Lesson content (volatile)
  lesson: LessonState

  // Actions
  // Parameters are used in implementation, only unused in type definition
  selectLesson: (
    // eslint-disable-next-line no-unused-vars
    levelIndex: number,
    // eslint-disable-next-line no-unused-vars
    moduleIndex: number,
    // eslint-disable-next-line no-unused-vars
    lessonIndex: number,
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
  lesson: {
    data: null,
    isLoading: false,
    loadingStartTime: null,
  },

  // =====================================================
  // ACTIONS
  // =====================================================
  resetLoadingState: () => {
    console.log("[DEBUG] Manually resetting loading state")
    set((state) => ({
      lesson: {
        ...state.lesson,
        isLoading: false,
        loadingStartTime: null,
      },
    }))
  },

  selectLesson: async (levelIndex, moduleIndex, lessonIndex) => {
    const state = get()

    // Check timeout if loading
    if (state.lesson.isLoading) {
      const now = Date.now()
      const loadingTime = now - (state.lesson.loadingStartTime || now)

      if (loadingTime > 5000) {
        console.log("[DEBUG] Loading timeout detected (>5s), forcing reset...")
        set((state) => ({
          lesson: {
            ...state.lesson,
            isLoading: false,
            loadingStartTime: null,
          },
        }))
      } else {
        console.log(
          `[DEBUG] selectLesson call ignored: another lesson is already loading (${Math.round(loadingTime / 1000)}s elapsed)`,
        )
        return
      }
    }

    console.log(
      `[DEBUG] selectLesson called: level=${levelIndex}, module=${moduleIndex}, lesson=${lessonIndex}`,
    )

    // Update navigation state
    if (
      levelIndex !== state.navigation.levelIndex ||
      moduleIndex !== state.navigation.moduleIndex ||
      lessonIndex !== state.navigation.lessonIndex
    ) {
      console.log(
        `[DEBUG] Updating navigation state: ${state.navigation.levelIndex},${state.navigation.moduleIndex},${state.navigation.lessonIndex} -> ${levelIndex},${moduleIndex},${lessonIndex}`,
      )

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

    // Load lesson content
    console.log(
      `[DEBUG] Loading lesson content (current data exists: ${!!state.lesson.data})`,
    )

    // Set loading state
    set({
      lesson: {
        data: null,
        isLoading: true,
        loadingStartTime: Date.now(),
      },
    })

    try {
      const lessonPath =
        state.levels[levelIndex]?.modules[moduleIndex]?.lessons[lessonIndex]
          ?.path

      console.log(`[DEBUG] Resolved lesson path: ${lessonPath}`)

      if (!lessonPath) {
        throw new Error("Lesson path not found")
      }

      console.log(`[DEBUG] Calling getLessonByPath for: ${lessonPath}`)
      const lessonData = await getLessonByPath(lessonPath)

      console.log(
        `[DEBUG] Lesson loaded successfully:`,
        lessonData?.title
          ? {
              title: lessonData.title,
              hasGrammar: !!lessonData.grammar,
              hasVocab: !!lessonData.vocabulary,
            }
          : "null/undefined",
      )

      // Update lesson data
      set({
        lesson: {
          data: lessonData,
          isLoading: false,
          loadingStartTime: null,
        },
      })
    } catch (error) {
      console.error("[ERROR] Failed to load lesson:", error)

      // Reset on error
      set({
        lesson: {
          data: null,
          isLoading: false,
          loadingStartTime: null,
        },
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
export const useLessonData = () => useCourseStore((state) => state.lesson.data)

export const useIsLoadingLesson = () =>
  useCourseStore((state) => state.lesson.isLoading)

export const useNavigation = () => useCourseStore((state) => state.navigation)
