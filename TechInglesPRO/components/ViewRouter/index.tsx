import React, { Suspense, useMemo } from "react"
import { useAppStore } from "../../store/appStore"
import LoadingSpinner from "../LoadingSpinner"

// Lazy imports
const LazyLessonViewer = React.lazy(() => import("../LessonViewer"))
const LazyPracticeHub = React.lazy(() => import("../PracticeHub"))
const LazyProgressDashboard = React.lazy(() => import("../ProgressDashboard"))

/**
 * Componente que renderiza la vista activa según el estado de la app
 * Maneja lazy loading y suspense automáticamente
 */
const ViewRouter: React.FC = () => {
  const activeView = useAppStore((state) => state.activeView)

  const activeComponent = useMemo(() => {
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
    <Suspense
      fallback={
        <div className="flex justify-center items-center h-full">
          <LoadingSpinner className="h-16 w-16 border-b-2 border-blue-500" />
        </div>
      }
    >
      {activeComponent}
    </Suspense>
  )
}

export default ViewRouter
