import React, { useMemo } from "react"
import { ChevronDownIcon } from "../icons"
import { Level } from "../../types"

interface NavigationTreeProps {
  levels: Level[]
  currentNavigation: {
    levelIndex: number
    moduleIndex: number
    lessonIndex: number
  }
  expandedItems: Record<string, boolean>
  onToggleExpanded: (id: string) => void
  onSelectLesson: (
    levelIdx: number,
    moduleIdx: number,
    lessonIdx: number,
  ) => void
  isCollapsed?: boolean
}

const NavigationTree: React.FC<NavigationTreeProps> = ({
  levels,
  currentNavigation,
  expandedItems,
  onToggleExpanded,
  onSelectLesson,
  isCollapsed = false,
}) => {
  if (isCollapsed) {
    // Modo collapsed: mostrar solo niveles y módulos activos
    return (
      <nav className="p-3 space-y-2">
        {levels.map((level, levelIdx) => (
          <div key={level.level} className="space-y-1">
            <button
              className={`w-full py-2 px-3 rounded text-left text-sm font-medium
                         hover:bg-gray-700/50 transition-colors
                         ${
                           currentNavigation.levelIndex === levelIdx
                             ? "bg-blue-500 text-white"
                             : "text-gray-400"
                         }`}
              title={level.name}
              onClick={() => onToggleExpanded(`level-${levelIdx}`)}
            >
              {level.level.toUpperCase()}
            </button>

            {expandedItems[`level-${levelIdx}`] && (
              <div className="ml-2 space-y-1">
                {level.modules.map((module, moduleIdx) => (
                  <button
                    key={module.title}
                    className={`w-full py-1 px-3 ml-2 rounded text-left text-xs
                               hover:bg-gray-700/50 transition-colors
                               ${
                                 currentNavigation.moduleIndex === moduleIdx &&
                                 currentNavigation.levelIndex === levelIdx
                                   ? "bg-blue-500/50 text-blue-200"
                                   : "text-gray-500"
                               }`}
                    title={module.title}
                    onClick={() => {
                      onToggleExpanded(`module-${levelIdx}-${moduleIdx}`)
                      // También navegar al módulo cuando se hace click
                      onSelectLesson(levelIdx, moduleIdx, 0)
                    }}
                  >
                    ●
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    )
  }

  // Modo normal expandido
  return (
    <nav className="p-2">
      {levels.map((level, levelIdx) => (
        <div key={levelIdx} className="mb-2">
          <button
            onClick={() => onToggleExpanded(`level-${levelIdx}`)}
            className="w-full flex justify-between items-center px-3 py-2 text-left rounded-md hover:bg-gray-700/50"
          >
            <span className="font-bold text-lg" style={{ color: level.color }}>
              {level.name}
            </span>
            {/* FIX: Add size classes to prevent visual bug after fixing component props */}
            <ChevronDownIcon
              className={`transition-transform h-5 w-5 ${
                expandedItems[`level-${levelIdx}`] ? "rotate-180" : ""
              }`}
            />
          </button>
          {expandedItems[`level-${levelIdx}`] && (
            <div className="pl-3 mt-1 space-y-1">
              {level.modules.map((module, moduleIdx) => (
                <div key={moduleIdx}>
                  <button
                    onClick={() =>
                      onToggleExpanded(`module-${levelIdx}-${moduleIdx}`)
                    }
                    className="w-full flex justify-between items-center px-2 py-2 text-left rounded-md hover:bg-gray-700/50"
                  >
                    <span className="font-semibold text-gray-300">
                      {module.title}
                    </span>
                    <ChevronDownIcon
                      className={`transition-transform h-4 w-4 ${
                        expandedItems[`module-${levelIdx}-${moduleIdx}`]
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>
                  {expandedItems[`module-${levelIdx}-${moduleIdx}`] && (
                    <ul className="pl-3 mt-1 border-l-2 border-gray-700">
                      {module.lessons.map((lesson, lessonIdx) => {
                        const isActive =
                          levelIdx === currentNavigation.levelIndex &&
                          moduleIdx === currentNavigation.moduleIndex &&
                          lessonIdx === currentNavigation.lessonIndex
                        return (
                          <li key={lessonIdx}>
                            <button
                              onClick={() =>
                                onSelectLesson(levelIdx, moduleIdx, lessonIdx)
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
  )
}

export default NavigationTree
