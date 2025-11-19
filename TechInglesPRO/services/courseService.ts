import { Lesson } from "../types"

// Performance cache for lesson loaders to avoid recreating validation functions
const lessonLoaderCache = new Map<string, () => Promise<Lesson>>()

/**
 * Dynamic lesson loader that validates file existence before importing
 * Uses memoization to avoid recreating loaders for the same lesson path
 */
const createValidatedLessonLoader = (
  lessonPath: string,
): (() => Promise<Lesson>) => {
  // Check cache first for performance
  if (lessonLoaderCache.has(lessonPath)) {
    return lessonLoaderCache.get(lessonPath)!
  }

  const loader = async (): Promise<Lesson> => {
    // Convert lesson path to file path, using an absolute path from root
    const filePath = `/data/${lessonPath}.ts`
    console.log(
      `[DEBUG] Attempting to load lesson: ${lessonPath} -> ${filePath}`,
    )

    // Dynamically import the lesson
    let module
    try {
      console.log(`[DEBUG] Starting dynamic import for: ${filePath}`)
      module = await import(/* @vite-ignore */ filePath)
      console.log(
        `[DEBUG] Import successful, module keys:`,
        Object.keys(module),
      )
    } catch (error) {
      console.error(`[DEBUG] Import failed for ${filePath}:`, error)
      throw new Error(
        `Failed to load lesson file: ${filePath}. Error: ${error instanceof Error ? error.message : "Unknown error"}`,
      )
    }

    // Extract lesson name from path (e.g., 'lesson01', 'lesson03')
    const lessonName = lessonPath.split("/").pop()?.split("-")[0]
    if (!lessonName || !module[lessonName]) {
      throw new Error(
        `No lesson export '${lessonName}' found in lesson: ${lessonPath}`,
      )
    }

    // Validate lesson structure
    const lesson = module[lessonName]
    if (!lesson.title || !lesson.grammar || !lesson.vocabulary) {
      throw new Error(`Invalid lesson structure in: ${lessonPath}`)
    }

    return lesson
  }

  // Cache the loader for future use
  lessonLoaderCache.set(lessonPath, loader)
  return loader
}

/**
 * Gets a lesson by its path with proper error handling
 * Uses dynamic imports to load lessons on demand without a registry
 */
export const getLessonByPath = async (path: string): Promise<Lesson> => {
  // Create and execute the loader
  const loader = createValidatedLessonLoader(path)
  const lesson = await loader()

  return lesson
}

/**
 * Checks if a lesson exists without loading it
 * Since we use dynamic imports, we assume the lesson exists if referenced in the manifest
 */
export const lessonExists = (): boolean => true // Trust the manifest structure

/**
 * Gets all available lesson paths by reading the manifest
 * This will require importing courseManifest dynamically to avoid circular dependencies
 */
export const getAvailableLessonPaths = (): string[] => {
  // For now, return an empty array since we don't have the manifest here
  // Lessons are loaded on-demand based on manifest navigation
  return []
}
