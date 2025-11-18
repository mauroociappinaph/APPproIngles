import React, { useState, useMemo, useEffect, useCallback } from "react"
import { useCourseStore } from "../store/courseStore"
import { useAppStore } from "../store/appStore"
import { SearchIcon, ChevronDownIcon } from "./icons"
import { Level, Module, Lesson, LessonDifficulty } from "../types"

const Sidebar: React.FC = () => {
  const levels = useCourseStore((state) => state.levels)
  const navigation = useCourseStore((state) => state.navigation)
  const selectLesson = useCourseStore((state) => state.selectLesson)

  const {
    levelIndex: currentLevelIndex,
    moduleIndex: currentModuleIndex,
    lessonIndex: currentLessonIndex,
  } = navigation

  const { activeView } = useAppStore()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm)
  const [difficultyFilter, setDifficultyFilter] = useState<
    "All" | LessonDifficulty
  >("All")

  const [expandedItems, setExpandedItems] = useState<{
    [key: string]: boolean
  }>({
    [`level-${currentLevelIndex}`]: true,
    [`module-${currentLevelIndex}-${currentModuleIndex}`]: true,
  })

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 300)

    return () => {
      clearTimeout(handler)
    }
  }, [searchTerm])

  useEffect(() => {
    if (isSidebarOpen && window.innerWidth < 768) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isSidebarOpen])

  // Optimize: Use useCallback and memoized dependencies to prevent unnecessary updates
  const updateExpandedItems = useCallback(() => {
    const levelId = `level-${currentLevelIndex}`
    const moduleId = `module-${currentLevelIndex}-${currentModuleIndex}`
    setExpandedItems((prev) => {
      // Only update if the current lesson's level/module isn't already expanded
      if (prev[levelId] && prev[moduleId]) {
        return prev // No update needed
      }
      return {
        ...prev,
        [levelId]: true,
        [moduleId]: true,
      }
    })
  }, [currentLevelIndex, currentModuleIndex])

  useEffect(() => {
    updateExpandedItems()
  }, [updateExpandedItems])

  // Optimize: Use ref to prevent unnecessary lessonSearchData recalculation
  const lessonSearchDataRef = React.useRef<typeof lessonSearchData>(null)

  // Pre-computed structure for better performance - only calculate once
  const lessonSearchData = useMemo(() => {
    if (lessonSearchDataRef.current) {
      return lessonSearchDataRef.current
    }

    const data: {
      levelIdx: number
      moduleIdx: number
      lessonIdx: number
      lesson: Lesson
      module: Module
      level: Level
      searchText: string // Pre-computed for fast searching
    }[] = []

    levels.forEach((level, levelIdx) => {
      level.modules.forEach((module, moduleIdx) => {
        ;(module.lessons as Lesson[]).forEach((lesson, lessonIdx) => {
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

    lessonSearchDataRef.current = data
    return data
  }, [levels])

  const filteredLessons = useMemo(() => {
    if (!debouncedSearchTerm && difficultyFilter === "All") return []

    const searchTerm = debouncedSearchTerm.toLowerCase()
    const shouldFilterDifficulty = difficultyFilter !== "All"
    const shouldSearch = debouncedSearchTerm.length > 0

    return lessonSearchData.filter(({ lesson, searchText }) => {
      const matchesDifficulty =
        !shouldFilterDifficulty || lesson.difficulty === difficultyFilter
      const matchesSearch = !shouldSearch || searchText.includes(searchTerm)
      return matchesDifficulty && (matchesSearch || !shouldSearch)
    })
  }, [debouncedSearchTerm, difficultyFilter, lessonSearchData])

  const handleSelectLesson = useCallback(
    (levelIdx: number, moduleIdx: number, lessonIdx: number) => {
      selectLesson(levelIdx, moduleIdx, lessonIdx)
      setSearchTerm("")
      if (window.innerWidth < 768) setIsSidebarOpen(false)
    },
    [selectLesson],
  )

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLElement>) => {
    const { key } = e
    const container = e.currentTarget

    // We are only interested in navigation keys
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(key)) {
      return
    }

    const focusableElements = Array.from(
      container.querySelectorAll("input, button"),
    ) as HTMLElement[]

    if (focusableElements.length === 0) return

    const currentIndex = focusableElements.findIndex(
      (el) => el === document.activeElement,
    )

    e.preventDefault() // Prevent default browser action (like scrolling) for all nav keys

    let nextIndex = -1

    switch (key) {
      case "ArrowDown":
        nextIndex =
          currentIndex >= 0 ? (currentIndex + 1) % focusableElements.length : 0
        break
      case "ArrowUp":
        nextIndex =
          currentIndex > 0 ? currentIndex - 1 : focusableElements.length - 1
        break
      case "Home":
        nextIndex = 0
        break
      case "End":
        nextIndex = focusableElements.length - 1
        break
    }

    if (nextIndex !== -1) {
      const elementToFocus = focusableElements[nextIndex]
      elementToFocus.focus()
      // Ensure the newly focused element is visible within the scrollable area
      elementToFocus.scrollIntoView({ block: "nearest" })
    }
  }, [])

  const toggleItem = useCallback((id: string) => {
    setExpandedItems((prev) => ({ ...prev, [id]: !prev[id] }))
  }, [])

  const sidebarClasses = `
    fixed md:relative z-20 w-80 h-full bg-gray-900/80 backdrop-blur-sm
    border-r border-gray-700/50 flex flex-col transition-transform duration-300 ease-in-out
    ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
    md:translate-x-0
    ${activeView !== "learn" ? "hidden md:flex" : "flex"}
  `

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
        className={`fixed top-4 left-4 z-30 p-2 bg-gray-800 rounded-md md:hidden ${activeView !== "learn" ? "hidden" : ""}`}
        aria-label="Toggle sidebar"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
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
              onChange={(e) =>
                setDifficultyFilter(e.target.value as "All" | LessonDifficulty)
              }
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
              <h3 className="text-xs font-semibold uppercase text-gray-400 px-2 pt-2">
                Search Results
              </h3>
              {filteredLessons.length > 0 ? (
                <ul>
                  {filteredLessons.map(
                    ({ levelIdx, moduleIdx, lessonIdx, lesson, level }) => (
                      <li key={`${levelIdx}-${moduleIdx}-${lessonIdx}`}>
                        <button
                          onClick={() =>
                            handleSelectLesson(levelIdx, moduleIdx, lessonIdx)
                          }
                          className="w-full text-left text-sm px-3 py-2 my-1 rounded-md bg-gray-800/50 hover:bg-blue-600/30"
                        >
                          <span
                            className="font-semibold block"
                            style={{ color: level.color }}
                          >
                            {lesson.title}
                          </span>
                          <span className="text-xs text-gray-400 block">
                            {level.name} &gt;{" "}
                            {levels[levelIdx].modules[moduleIdx].title}
                          </span>
                        </button>
                      </li>
                    ),
                  )}
                </ul>
              ) : (
                <p className="text-sm text-gray-500 px-3 py-4">
                  No lessons found.
                </p>
              )}
            </div>
          ) : (
            <nav className="p-2">
              {levels.map((level, levelIdx) => (
                <div key={levelIdx} className="mb-2">
                  <button
                    onClick={() => toggleItem(`level-${levelIdx}`)}
                    className="w-full flex justify-between items-center px-3 py-2 text-left rounded-md hover:bg-gray-700/50"
                  >
                    <span
                      className="font-bold text-lg"
                      style={{ color: level.color }}
                    >
                      {level.name}
                    </span>
                    {/* FIX: Add size classes to prevent visual bug after fixing component props */}
                    <ChevronDownIcon
                      className={`transition-transform h-5 w-5 ${expandedItems[`level-${levelIdx}`] ? "rotate-180" : ""}`}
                    />
                  </button>
                  {expandedItems[`level-${levelIdx}`] && (
                    <div className="pl-3 mt-1 space-y-1">
                      {level.modules.map((module, moduleIdx) => (
                        <div key={moduleIdx}>
                          <button
                            onClick={() =>
                              toggleItem(`module-${levelIdx}-${moduleIdx}`)
                            }
                            className="w-full flex justify-between items-center px-2 py-2 text-left rounded-md hover:bg-gray-700/50"
                          >
                            <span className="font-semibold text-gray-300">
                              {module.title}
                            </span>
                            <ChevronDownIcon
                              className={`transition-transform h-4 w-4 ${expandedItems[`module-${levelIdx}-${moduleIdx}`] ? "rotate-180" : ""}`}
                            />
                          </button>
                          {expandedItems[`module-${levelIdx}-${moduleIdx}`] && (
                            <ul className="pl-3 mt-1 border-l-2 border-gray-700">
                              {module.lessons.map((lesson, lessonIdx) => {
                                const isActive =
                                  levelIdx === currentLevelIndex &&
                                  moduleIdx === currentModuleIndex &&
                                  lessonIdx === currentLessonIndex
                                return (
                                  <li key={lessonIdx}>
                                    <button
                                      onClick={() =>
                                        handleSelectLesson(
                                          levelIdx,
                                          moduleIdx,
                                          lessonIdx,
                                        )
                                      }
                                      className={`w-full text-left text-sm px-3 py-2 rounded-md transition-colors ${
                                        isActive
                                          ? "bg-blue-600/30 text-white font-semibold"
                                          : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                                      }`}
                                    >
                                      {lesson.title}
                                    </button>
                                  </li>
                                )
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
  )
}

export default React.memo(Sidebar)
