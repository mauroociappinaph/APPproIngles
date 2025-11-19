import React from "react"

interface SearchResultsProps {
  results: Array<{
    levelIdx: number
    moduleIdx: number
    lessonIdx: number
    lesson: any
    level: any
  }>
  onSelectLesson: (
    levelIdx: number,
    moduleIdx: number,
    lessonIdx: number,
  ) => void
  levels: any[]
  isCollapsed?: boolean
}

const SearchResults: React.FC<SearchResultsProps> = ({
  results,
  onSelectLesson,
  levels,
  isCollapsed = false,
}) => {
  if (results.length === 0) {
    return <p className="text-sm text-gray-500 px-3 py-4">No lessons found.</p>
  }

  return (
    <ul>
      {results.map(({ levelIdx, moduleIdx, lessonIdx, lesson, level }) => (
        <li key={`${levelIdx}-${moduleIdx}-${lessonIdx}`}>
          <button
            onClick={() => onSelectLesson(levelIdx, moduleIdx, lessonIdx)}
            className="w-full text-left text-sm px-3 py-2 my-1 rounded-md bg-gray-800/50 hover:bg-blue-600/30"
          >
            <span
              className="font-semibold block"
              style={{ color: level.color }}
            >
              {lesson.title}
            </span>
            <span className="text-xs text-gray-400 block">
              {level.name} {">"} {levels[levelIdx].modules[moduleIdx].title}
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export default SearchResults
