import { useState, useMemo, useEffect } from "react"
import { useCourseStore } from "../store/courseStore"
import { LessonDifficulty } from "../types"

export const useLessonSearch = () => {
  const levels = useCourseStore((state) => state.levels)
  const [searchTerm, setSearchTerm] = useState("")
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("")
  const [difficultyFilter, setDifficultyFilter] = useState<
    "All" | LessonDifficulty
  >("All")

  // Debounce search term
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 300)
    return () => clearTimeout(handler)
  }, [searchTerm])

  // Pre-computed search data
  const searchData = useMemo(() => {
    const data: Array<{
      levelIdx: number
      moduleIdx: number
      lessonIdx: number
      lesson: any
      module: any
      level: any
      searchText: string
    }> = []

    levels.forEach((level, levelIdx) => {
      level.modules.forEach((module, moduleIdx) => {
        module.lessons.forEach((lesson, lessonIdx) => {
          data.push({
            levelIdx,
            moduleIdx,
            lessonIdx,
            lesson,
            module,
            level,
            searchText:
              `${lesson.title} ${module.title} ${level.name}`.toLowerCase(),
          })
        })
      })
    })

    return data
  }, [levels])

  // Filtered results
  const filteredLessons = useMemo(() => {
    if (!debouncedSearchTerm && difficultyFilter === "All") return []

    const searchLower = debouncedSearchTerm.toLowerCase()

    return searchData.filter(({ lesson, searchText }) => {
      const matchesDifficulty =
        difficultyFilter === "All" || lesson.difficulty === difficultyFilter
      const matchesSearch =
        !debouncedSearchTerm || searchText.includes(searchLower)
      return matchesDifficulty && matchesSearch
    })
  }, [debouncedSearchTerm, difficultyFilter, searchData])

  return {
    searchTerm,
    setSearchTerm,
    debouncedSearchTerm,
    difficultyFilter,
    setDifficultyFilter,
    filteredLessons,
  }
}
