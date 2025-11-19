import React from "react"
import { SearchIcon } from "../icons"
import { LessonDifficulty } from "../../types"

interface SearchBarProps {
  searchTerm: string
  onSearchChange: (value: string) => void
  difficultyFilter: "All" | LessonDifficulty
  onDifficultyChange: (value: "All" | LessonDifficulty) => void
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  difficultyFilter,
  onDifficultyChange,
}) => {
  return (
    <div className="p-4 border-b border-gray-700/50">
      <div className="relative">
        <input
          type="text"
          placeholder="Search lessons..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
        />
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
      </div>

      <select
        value={difficultyFilter}
        onChange={(e) =>
          onDifficultyChange(e.target.value as "All" | LessonDifficulty)
        }
        className="w-full mt-2 pl-3 pr-8 py-1.5 bg-gray-800 border border-gray-600 rounded-lg text-sm text-gray-300 focus:ring-2 focus:ring-blue-500"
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
