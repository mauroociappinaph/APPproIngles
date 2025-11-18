import { useEffect, useRef } from "react"
import { useCourseStore } from "../store/courseStore"

/**
 * Hook que carga la lección inicial al montar la aplicación
 * Solo se ejecuta una vez y valida que no haya carga en progreso
 */
export const useInitialLessonLoader = () => {
  const selectLesson = useCourseStore((state) => state.selectLesson)
  const navigation = useCourseStore((state) => state.navigation)
  const lesson = useCourseStore((state) => state.lesson)

  const hasInitialized = useRef(false)

  useEffect(() => {
    if (hasInitialized.current) {
      console.log("[DEBUG] App already initialized, skipping")
      return
    }

    const timeoutId = setTimeout(() => {
      const { levelIndex, moduleIndex, lessonIndex } = navigation
      const { data: currentLessonData, isLoading: isLoadingLesson } = lesson

      if (!currentLessonData && !isLoadingLesson) {
        console.log(
          `[DEBUG] Loading initial lesson: ${levelIndex}, ${moduleIndex}, ${lessonIndex}`,
        )
        hasInitialized.current = true
        selectLesson(levelIndex, moduleIndex, lessonIndex)
      } else if (currentLessonData) {
        console.log("[DEBUG] Lesson data already exists, skipping")
        hasInitialized.current = true
      } else {
        console.log("[DEBUG] Lesson already loading, skipping")
      }
    }, 100)

    return () => clearTimeout(timeoutId)
  }, []) // Solo al montar
}
