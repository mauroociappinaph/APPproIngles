import React, { useMemo, useCallback } from "react"
import { useCourseStore } from "../../store/courseStore"
import { useChatStore } from "../../store/chatStore"
import LessonCard from "../LessonCard"
import ErrorBoundary from "../ErrorBoundary"
import { ChevronLeftIcon, ChevronRightIcon } from "../icons"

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
)

const LessonViewer: React.FC = () => {
  console.log(`[DEBUG] LessonViewer render start`)

  const levels = useCourseStore((state) => state.levels)
  const navigation = useCourseStore((state) => state.navigation)
  const lesson = useCourseStore((state) => state.lesson)
  const prevLesson = useCourseStore((state) => state.prevLesson)
  const nextLesson = useCourseStore((state) => state.nextLesson)

  const { setContext } = useChatStore()

  const { levelIndex, moduleIndex, lessonIndex } = navigation
  const { data: currentLessonData, isLoading: isLoadingLesson } = lesson

  console.log(`[DEBUG] LessonViewer state:`, {
    currentLevelIndex: levelIndex,
    currentModuleIndex: moduleIndex,
    currentLessonIndex: lessonIndex,
    hasLessonData: !!currentLessonData,
    isLoadingLesson,
    lessonTitle: currentLessonData?.title || "NO TITLE",
    lessonDataID: currentLessonData
      ? currentLessonData.title + Date.now()
      : "no-data", // Force unique ID for debugging
  })

  // Add this to understand updates over time
  React.useEffect(() => {
    console.log(`[DEBUG] LessonView data changed:`, {
      isLoading: isLoadingLesson,
      hasData: !!currentLessonData,
      title: currentLessonData?.title,
      timestamp: Date.now(),
    })
  }, [currentLessonData, isLoadingLesson])

  const level = levels[levelIndex]
  const module = level?.modules[moduleIndex]

  console.log(`[DEBUG] Level/Module data:`, {
    levelExists: !!level,
    levelName: level?.name,
    moduleExists: !!module,
    moduleTitle: module?.title,
    lessonCountInModule: module?.lessons?.length || 0,
  })

  // Memoize expensive calculations to prevent unnecessary re-computations
  const navigationState = useMemo(() => {
    if (!level || !module) {
      return { isFirstLesson: false, isLastLesson: false }
    }

    const lastLevel = levels[levels.length - 1]
    const lastModule = lastLevel.modules[lastLevel.modules.length - 1]

    return {
      isFirstLesson: levelIndex === 0 && moduleIndex === 0 && lessonIndex === 0,
      isLastLesson:
        levelIndex === levels.length - 1 &&
        moduleIndex === lastLevel.modules.length - 1 &&
        lessonIndex === lastModule.lessons.length - 1,
    }
  }, [levels, levelIndex, moduleIndex, lessonIndex, level, module])

  const { isFirstLesson, isLastLesson } = navigationState

  // Memoize expensive context string generation to prevent chat re-computations
  const chatContext = useMemo(() => {
    if (!currentLessonData) return null
    const vocabItems = currentLessonData.vocabulary
      .map((v) => v.item)
      .join(", ")
    return `The user is viewing lesson '${currentLessonData.title}' about '${currentLessonData.grammar.title}'. Key vocabulary includes: ${vocabItems}.`
  }, [
    currentLessonData?.title,
    currentLessonData?.grammar.title,
    currentLessonData?.vocabulary,
  ])

  // Stable callback to prevent useEffect re-runs
  const updateChatContext = useCallback(() => {
    if (chatContext) setContext(chatContext)
  }, [chatContext, setContext])

  React.useEffect(updateChatContext, [updateChatContext])

  // Early return if level or module don't exist
  if (!level || !module) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-12">
          <p className="text-gray-400">Loading course structure...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <span
          className="text-sm font-bold tracking-wider uppercase"
          style={{ color: level.color }}
        >
          {level.level} &mdash; {level.name}
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white mt-2">
          {module.title}
        </h1>
        <p className="text-lg text-gray-400 mt-3 max-w-2xl">
          {module.objective}
        </p>
      </div>

      {isLoadingLesson || !currentLessonData ? (
        <>
          <LessonSkeleton />
          <div
            style={{
              position: "fixed",
              bottom: "20px",
              right: "20px",
              background: "red",
              color: "white",
              padding: "10px",
              borderRadius: "5px",
              fontSize: "12px",
              zIndex: 9999,
            }}
          >
            <div>LOADING: {isLoadingLesson ? "YES" : "NO"}</div>
            <div>HAS DATA: {currentLessonData ? "YES" : "NO"}</div>
            <div>TITLE: {currentLessonData?.title || "NONE"}</div>
          </div>
        </>
      ) : (
        <ErrorBoundary
          fallback={
            <div className="text-red-400 p-4">
              Failed to load lesson content. Please try again.
            </div>
          }
        >
          <LessonCard lesson={currentLessonData} />
        </ErrorBoundary>
      )}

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
          Lesson {lessonIndex + 1} of {module.lessons.length}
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
  )
}

// Memoize entire component to prevent unnecessary re-renders when parent props change
export default React.memo(LessonViewer)
