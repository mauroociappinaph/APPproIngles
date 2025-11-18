import React, { Suspense, useEffect, useRef } from "react"
import Sidebar from "./components/Sidebar"
import Chatbot from "./components/Chatbot"
import TopNav from "./components/TopNav"
import FocusMode from "./components/FocusMode"
import { useAppStore } from "./store/appStore"
import { useCourseStore } from "./store/courseStore"
import LoadingSpinner from "./components/LoadingSpinner"

const LazyLessonViewer = React.lazy(() => import("./components/LessonViewer"))
const LazyPracticeHub = React.lazy(() => import("./components/PracticeHub"))
const LazyProgressDashboard = React.lazy(
  () => import("./components/ProgressDashboard"),
)

const App: React.FC = () => {
  const activeView = useAppStore((state) => state.activeView)
  const isFocusModeActive = useAppStore((state) => state.isFocusModeActive)
  const selectLesson = useCourseStore((state) => state.selectLesson)
  const navigation = useCourseStore((state) => state.navigation)
  const lesson = useCourseStore((state) => state.lesson)

  const hasInitialized = useRef(false)

  useEffect(() => {
    // ✅ Prevenir múltiples llamadas, pero permitir reintentos
    if (hasInitialized.current) {
      console.log("[DEBUG] App already initialized, skipping")
      return
    }

    // Delay para evitar race conditions
    const timeoutId = setTimeout(() => {
      const { levelIndex, moduleIndex, lessonIndex } = navigation
      const { data: currentLessonData, isLoading: isLoadingLesson } = lesson

      // ✅ Cargar si no hay datos y no está cargando
      if (!currentLessonData && !isLoadingLesson) {
        console.log(
          `[DEBUG] App useEffect - selecting initial lesson: ${levelIndex}, ${moduleIndex}, ${lessonIndex}`,
        )
        hasInitialized.current = true // ✅ Marcar después de la verificación
        selectLesson(levelIndex, moduleIndex, lessonIndex)
      } else if (currentLessonData) {
        console.log(
          "[DEBUG] App useEffect - lesson data already exists, skipping load",
        )
        hasInitialized.current = true
      } else {
        console.log("[DEBUG] App useEffect - lesson already loading, skipping")
      }
    }, 100)

    return () => {
      clearTimeout(timeoutId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // Mantener vacío

  const renderActiveView = React.useMemo(() => {
    switch (activeView) {
      case "practice":
        return <LazyPracticeHub key="practice" />
      case "progress":
        return <LazyProgressDashboard key="progress" />
      case "learn":
      default:
        return <LazyLessonViewer key="learn" />
    }
  }, [activeView])

  return (
    <div className="flex flex-col h-screen bg-gray-950/50 text-gray-100 font-sans">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          <Suspense
            fallback={
              <div className="flex justify-center items-center h-full">
                <LoadingSpinner className="h-16 w-16 border-b-2 border-blue-500" />
              </div>
            }
          >
            {renderActiveView}
          </Suspense>
        </main>
      </div>
      <Chatbot />
      {isFocusModeActive && <FocusMode />}
    </div>
  )
}

export default App
