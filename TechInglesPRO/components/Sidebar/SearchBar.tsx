import React from "react"
import { SearchIcon, ChevronLeftIcon } from "../icons"
import { LessonDifficulty } from "../../types"
import { useSidebar } from "../../contexts/SidebarContext"

interface SearchBarProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  difficultyFilter: "All" | LessonDifficulty
  onDifficultyChange: (value: "All" | LessonDifficulty) => void
  isCollapsed?: boolean
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  difficultyFilter,
  onDifficultyChange,
  isCollapsed = false,
}) => {
  const { toggle } = useSidebar()

  if (isCollapsed) {
    return (
      <div className="p-3 border-b border-gray-700/50">
        <button
          onClick={toggle}
          className="w-full aspect-square flex items-center justify-center
                     bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
          aria-label="Expand sidebar"
          title="Expand sidebar"
        >
          <ChevronLeftIcon />
        </button>
      </div>
    )
  }

  return (
    <div className="p-4 border-b border-gray-700/50">
      <div className="flex items-center gap-3 mb-3">
        <h2 className="font-semibold text-gray-200">Navigation</h2>
        <button
          onClick={toggle}
          className="ml-auto p-1 hover:bg-gray-700/50 rounded transition-colors"
          aria-label="Collapse sidebar"
          title="Collapse sidebar"
        >
          <ChevronLeftIcon className="h-5 w-5 text-gray-400" />
        </button>
      </div>

      <div className="relative mb-3">
        <input
          type="text"
          placeholder="Search lessons..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
      </div>

      <select
        value={difficultyFilter}
        onChange={(e) =>
          onDifficultyChange(e.target.value as "All" | LessonDifficulty)
        }
        className="w-full pl-3 pr-8 py-1.5 bg-gray-800 border border-gray-600 rounded-lg text-sm text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      >
        <option value="All">All Difficulties</option>
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>
    </div>
  )
}

export default SearchBar
