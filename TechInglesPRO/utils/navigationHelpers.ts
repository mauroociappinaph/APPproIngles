import { Level } from "../types"

/**
 * Navigation helper utilities to eliminate DRY violations
 * Replaces 60+ lines of duplicated navigation logic in courseStore.ts
 */

// Position interface for navigation calculations
export interface NavigationPosition {
  level: number
  module: number
  lesson: number
}

/**
 * Calculate the next lesson position or return null if no next lesson exists
 * eliminates 30+ lines of duplicated logic in nextLesson/prevLesson functions
 */
export const getNextPosition = (
  levels: Level[],
  current: NavigationPosition,
): NavigationPosition | null => {
  const currentLevel = levels[current.level]
  if (!currentLevel?.modules) return null

  const currentModule = currentLevel.modules[current.module]
  if (!currentModule?.lessons) return null

  // Next lesson in current module
  if (current.lesson < currentModule.lessons.length - 1) {
    return {
      level: current.level,
      module: current.module,
      lesson: current.lesson + 1,
    }
  }

  // Next module in current level
  if (current.module < currentLevel.modules.length - 1) {
    return {
      level: current.level,
      module: current.module + 1,
      lesson: 0,
    }
  }

  // Next level
  if (current.level < levels.length - 1) {
    return {
      level: current.level + 1,
      module: 0,
      lesson: 0,
    }
  }

  // No more lessons (end reached)
  return null
}

/**
 * Calculate the previous lesson position or return null if no previous lesson exists
 * eliminates duplicated logic for backward navigation
 */
export const getPrevPosition = (
  levels: Level[],
  current: NavigationPosition,
): NavigationPosition | null => {
  // Previous lesson in current module
  if (current.lesson > 0) {
    return {
      level: current.level,
      module: current.module,
      lesson: current.lesson - 1,
    }
  }

  // Previous module in current level
  if (current.module > 0) {
    const prevModule = levels[current.level].modules[current.module - 1]
    if (!prevModule?.lessons) return null

    return {
      level: current.level,
      module: current.module - 1,
      lesson: prevModule.lessons.length - 1,
    }
  }

  // Previous level
  if (current.level > 0) {
    const prevLevel = levels[current.level - 1]
    if (!prevLevel?.modules) return null

    const lastModuleIndex = prevLevel.modules.length - 1
    const lastModule = prevLevel.modules[lastModuleIndex]
    if (!lastModule?.lessons) return null

    return {
      level: current.level - 1,
      module: lastModuleIndex,
      lesson: lastModule.lessons.length - 1,
    }
  }

  // No more lessons (beginning reached)
  return null
}

/**
 * Get navigation boundary information (first/last lesson detection)
 * eliminates duplicated boundary calculation logic
 */
export const getNavigationBounds = (
  levels: Level[],
  current: NavigationPosition,
): {
  isFirst: boolean
  isLast: boolean
  canGoNext: boolean
  canGoPrev: boolean
} => {
  const isFirst =
    current.level === 0 && current.module === 0 && current.lesson === 0
  const isLast = (() => {
    const lastLevel = levels[levels.length - 1]
    if (!lastLevel?.modules) return false

    const lastModule = lastLevel.modules[lastLevel.modules.length - 1]
    if (!lastModule?.lessons) return false

    return (
      current.level === levels.length - 1 &&
      current.module === lastLevel.modules.length - 1 &&
      current.lesson === lastModule.lessons.length - 1
    )
  })()

  return {
    isFirst,
    isLast,
    canGoNext: !isLast,
    canGoPrev: !isFirst,
  }
}

/**
 * Validate if a position exists in the given levels structure
 * eliminates repetitive bounds checking logic
 */
export const isValidPosition = (
  levels: Level[],
  position: NavigationPosition,
): boolean => {
  const level = levels[position.level]
  if (!level?.modules) return false

  const module = level.modules[position.module]
  if (!module?.lessons) return false

  return (
    position.lesson >= 0 &&
    position.lesson < module.lessons.length &&
    position.module >= 0 &&
    position.module < level.modules.length &&
    position.level >= 0 &&
    position.level < levels.length
  )
}

/**
 * Get total number of lessons across all levels and modules
 * useful for progress calculations
 */
export const getTotalLessons = (levels: Level[]): number => {
  return levels.reduce((total, level) => {
    return (
      total +
      level.modules.reduce((levelTotal, module) => {
        return levelTotal + module.lessons.length
      }, 0)
    )
  }, 0)
}

/**
 * Convert position to absolute lesson index for progress tracking
 * useful for progress bar calculations
 */
export const getAbsoluteLessonIndex = (
  levels: Level[],
  position: NavigationPosition,
): number => {
  let totalLessons = 0

  // Count lessons in previous levels
  for (let l = 0; l < position.level; l++) {
    const level = levels[l]
    for (const module of level.modules) {
      totalLessons += module.lessons.length
    }
  }

  // Count lessons in current level's previous modules
  const currentLevel = levels[position.level]
  for (let m = 0; m < position.module; m++) {
    totalLessons += currentLevel.modules[m].lessons.length
  }

  // Add current lesson index
  totalLessons += position.lesson

  return totalLessons
}
