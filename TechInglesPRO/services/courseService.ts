import { Lesson } from "../types"

/**
 * Dynamic lesson loader that validates file existence before importing
 * This prevents build errors when lesson files are missing or corrupted
 */
const createValidatedLessonLoader = (
  lessonPath: string,
): (() => Promise<{ default: Lesson }>) => {
  return async () => {
    try {
      // Convert lesson path to file path
      const filePath = `../data/${lessonPath}.ts`

      // Dynamically import the lesson
      const module = await import(filePath)

      // Validate the exported lesson
      if (!module.default) {
        throw new Error(`No default export found in lesson: ${lessonPath}`)
      }

      // Validate lesson structure
      const lesson = module.default
      if (!lesson.title || !lesson.grammar || !lesson.vocabulary) {
        throw new Error(`Invalid lesson structure in: ${lessonPath}`)
      }

      return module
    } catch (error) {
      console.error(`Failed to load lesson ${lessonPath}:`, error)
      throw error
    }
  }
}

/**
 * Registry of available lessons with their dynamic loaders
 * Only includes lessons that are known to exist
 */
const availableLessons = new Map([
  ["c1/module13-technical-leadership/lesson01-managing-teams", true],
  [
    "c2/module21-cross-cultural-communication/lesson01-british-vs-american",
    true,
  ],
])

/**
 * Gets a lesson by its path with proper error handling
 */
export const getLessonByPath = async (path: string): Promise<Lesson> => {
  // Check if the lesson is registered
  if (!availableLessons.has(path)) {
    throw new Error(`Lesson not found: ${path}`)
  }

  // Create and execute the loader
  const loader = createValidatedLessonLoader(path)
  const module = await loader()

  return module.default
}

/**
 * Checks if a lesson exists without loading it
 */
export const lessonExists = (path: string): boolean => {
  return availableLessons.has(path)
}

/**
 * Gets all available lesson paths
 */
export const getAvailableLessonPaths = (): string[] => {
  return Array.from(availableLessons.keys())
}
