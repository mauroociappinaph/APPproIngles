// components/Sidebar/index.tsx
import React, { useCallback } from "react"
import { useCourseStore } from "../../store/courseStore"
import {
  useSidebarState,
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

const Sidebar: React.FC = () => {
  const levels = useCourseStore((state) => state.levels)
  const navigation = useCourseStore((state) => state.navigation)
  const selectLesson = useCourseStore((state) => state.selectLesson)

  const { isOpen, toggle, close, shouldShow } = useSidebarState()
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

  useBodyScrollLock(isOpen)

  const handleSelectLesson = useCallback(
    (levelIdx: number, moduleIdx: number, lessonIdx: number) => {
      selectLesson(levelIdx, moduleIdx, lessonIdx)
      setSearchTerm("")
      if (window.innerWidth < 768) close()
    },
    [selectLesson, setSearchTerm, close],
  )

  const sidebarClasses = `
    fixed md:relative z-20 w-80 h-full bg-gray-900/80 backdrop-blur-sm
    border-r border-gray-700/50 flex flex-col transition-transform duration-300 ease-in-out
    ${isOpen ? "translate-x-0" : "-translate-x-full"}
    md:translate-x-0
    ${shouldShow ? "flex" : "hidden md:flex"}
  `

  return (
    <>
      <Overlay isVisible={isOpen} onClick={close} />
      <MobileToggle onClick={toggle} shouldShow={shouldShow} />

      <aside className={sidebarClasses} onKeyDown={handleKeyDown}>
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          difficultyFilter={difficultyFilter}
          onDifficultyChange={setDifficultyFilter}
        />

        <div className="flex-1 overflow-y-auto">
          {debouncedSearchTerm ? (
            <div className="p-2">
              <h3 className="text-xs font-semibold uppercase text-gray-400 px-2 pt-2">
                Search Results
              </h3>
              <SearchResults
                results={filteredLessons}
                onSelectLesson={handleSelectLesson}
                levels={levels}
              />
            </div>
          ) : (
            <NavigationTree
              levels={levels}
              currentNavigation={navigation}
              expandedItems={expandedItems}
              onToggleExpanded={toggleExpanded}
              onSelectLesson={handleSelectLesson}
            />
          )}
        </div>
      </aside>
    </>
  )
}

export default React.memo(Sidebar)
