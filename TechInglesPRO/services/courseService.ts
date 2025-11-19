import { Lesson } from "../types"

// Performance cache for lesson loaders to avoid recreating validation functions
const lessonLoaderCache = new Map<string, () => Promise<Lesson>>()

/**
 * Dynamic lesson loader that validates file existence before importing
 * Handles both old and new lesson structures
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
    // Try multiple file paths to support both old and new lesson structures
    const possiblePaths = [
      `/data/${lessonPath}.ts`, // Old structure: /data/a1/module01-getting-started/lesson01.ts
      `/data/levels/${lessonPath.replace(/\//g, "/modules/")}.ts`, // Alternative old
    ]

    // For standardized lessons, convert to the actual file naming pattern
    const pathParts = lessonPath.split("/")
    if (pathParts.length >= 3 && lessonPath.includes("-standardized")) {
      const modulePath = pathParts.slice(0, 2).join("/") // "a1/module01-getting-started"
      const lessonPart = pathParts[2] // "lesson06-thinking-in-systems-standardized"
      const match = lessonPart.match(/lesson(\d+)-/)
      const lessonNumber = match?.[1] // Extract "06"
      if (lessonNumber) {
        const standardizedPath = `/data/levels/${modulePath.replace(/\//g, "/modules/")}/lessons/lesson${lessonNumber}-standardized.ts`
        possiblePaths.push(standardizedPath) // /data/levels/a1/modules/module01-getting-started/lessons/lesson06-standardized.ts
      }
    }
    possiblePaths.push(
      `/data/levels/${lessonPath.replace("/lesson", "/lessons/lesson")}.ts`,
    ) // Keep original as fallback

    let module
    let successfulPath = ""

    for (const filePath of possiblePaths) {
      try {
        console.log(
          `[DEBUG] Attempting to load lesson: ${lessonPath} -> ${filePath}`,
        )
        module = await import(/* @vite-ignore */ filePath)
        successfulPath = filePath
        console.log(
          `[DEBUG] Import successful for: ${filePath}, module keys:`,
          Object.keys(module),
        )
        break // Found a working path, stop trying
      } catch (error) {
        console.log(
          `[DEBUG] Import failed for ${filePath}:`,
          error instanceof Error ? error.message : "Unknown error",
        )
        // Continue to next path
      }
    }

    if (!module || !successfulPath) {
      throw new Error(
        `Failed to load lesson: '${lessonPath}'. Tried paths: ${possiblePaths.join(", ")}`,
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
