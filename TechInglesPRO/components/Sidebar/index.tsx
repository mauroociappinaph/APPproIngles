// components/Sidebar/index.tsx
import React, { useCallback } from "react"
import { motion } from "framer-motion"
import { useCourseStore } from "../../store/courseStore"
import { useSidebar } from "../../contexts/SidebarContext"
import {
  useLessonSearch,
  useExpandedItems,
  useBodyScrollLock,
  useKeyboardNavigation,
} from "../../hooks"
import SearchBar from "./SearchBar"
import SearchResults from "./SearchResults"
import MobileToggle from "./MobileToggle"
import Overlay from "./Overlay"
import NavigationTree from "./NavigationTree"
import FloatingToggleButton from "./FloatingToggleButton"

const Sidebar: React.FC = () => {
  const levels = useCourseStore((state) => state.levels)
  const navigation = useCourseStore((state) => state.navigation)
  const selectLesson = useCourseStore((state) => state.selectLesson)

  const { isExpanded, isCollapsed, isHidden } = useSidebar()

  const {
    searchTerm,
    setSearchTerm,
    debouncedSearchTerm,
    difficultyFilter,
    setDifficultyFilter,
    filteredLessons,
  } = useLessonSearch()
  const { expandedItems, toggle: toggleExpanded } = useExpandedItems()
  const { handleKeyDown } = useKeyboardNavigation()

  useBodyScrollLock(false) // Ya no necesitamos este hook con el nuevo sistema

  const handleSelectLesson = useCallback(
    (levelIdx: number, moduleIdx: number, lessonIdx: number) => {
      selectLesson(levelIdx, moduleIdx, lessonIdx)
      setSearchTerm("")
    },
    [selectLesson, setSearchTerm],
  )

  if (isHidden) return null

  const sidebarWidth = isExpanded ? 320 : isCollapsed ? 64 : 0
  const sidebarClasses = `
    fixed md:relative z-20 h-full bg-gray-900/80 backdrop-blur-sm
    border-r border-gray-700/50 flex flex-col overflow-hidden
  `

  return (
    <>
      {/* Overlay para mobile */}
      <Overlay isVisible={false} onClick={() => {}} />

      {/* Botón flotante para toggle cuando está collapsed */}
      <FloatingToggleButton />

      {/* Sidebar principal con animaciones */}
      <motion.aside
        initial={false}
        animate={{
          width: sidebarWidth,
          opacity: isCollapsed ? 0.9 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30,
        }}
        className={sidebarClasses}
        onKeyDown={handleKeyDown}
      >
        {/* SearchBar adaptativo */}
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          difficultyFilter={difficultyFilter}
          onDifficultyChange={setDifficultyFilter}
          isCollapsed={isCollapsed}
        />

        {/* Contenido principal */}
        <div className="flex-1 overflow-y-auto">
          {/* Buscar vs navegación normal */}
          {debouncedSearchTerm ? (
            <div className="p-2">
              {!isCollapsed && (
                <h3 className="text-xs font-semibold uppercase text-gray-400 px-2 pt-2">
                  Search Results
                </h3>
              )}
              <SearchResults
                results={filteredLessons}
                onSelectLesson={handleSelectLesson}
                levels={levels}
                isCollapsed={isCollapsed}
              />
            </div>
          ) : (
            <NavigationTree
              levels={levels}
              currentNavigation={navigation}
              expandedItems={expandedItems}
              onToggleExpanded={toggleExpanded}
              onSelectLesson={handleSelectLesson}
              isCollapsed={isCollapsed}
            />
          )}
        </div>
      </motion.aside>
    </>
  )
}

export default React.memo(Sidebar)
