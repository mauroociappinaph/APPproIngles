import { useState, useCallback, useEffect } from "react"
import { useCourseStore } from "../store/courseStore"

export const useExpandedItems = () => {
  const navigation = useCourseStore((state) => state.navigation)
  const { levelIndex, moduleIndex } = navigation

  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({
    [`level-${levelIndex}`]: true,
    [`module-${levelIndex}-${moduleIndex}`]: true,
  })

  const toggle = useCallback((id: string) => {
    setExpandedItems((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  // Auto-expand current lesson's level and module
  useEffect(() => {
    setExpandedItems((prev) => ({
      ...prev,
      [`level-${levelIndex}`]: true,
      [`module-${levelIndex}-${moduleIndex}`]: true,
    }))
  }, [levelIndex, moduleIndex])

  return { expandedItems, toggle }
}
