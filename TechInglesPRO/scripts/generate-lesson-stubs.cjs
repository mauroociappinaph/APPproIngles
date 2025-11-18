#!/usr/bin/env node

/**
 * Script to generate minimal valid lesson structures for incomplete files
 */

const fs = require("fs")
const path = require("path")

// Read the list of incomplete files
const incompleteFiles = fs
  .readFileSync("incomplete-lessons.txt", "utf8")
  .trim()
  .split("\n")
  .filter((f) => f.length > 0)

console.log(
  `Generating stubs for ${incompleteFiles.length} incomplete lesson files...`,
)

function generateLessonStub(filename) {
  // Extract lesson info from filename
  const match = filename.match(/lesson(\d+)-(.+)\.ts$/)
  if (!match) {
    console.error(`Could not parse filename: ${filename}`)
    return null
  }

  const lessonNumber = match[1]
  const lessonSlug = match[2]
  const lessonName = lessonSlug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
    .replace(/And/g, "&")

  // Generate basic lesson structure
  const stub = `import { Lesson } from "${
    filename.includes("/a1/") || filename.includes("/a2/")
      ? "../../../types"
      : filename.includes("/b1/") || filename.includes("/b2/")
        ? "../../../types"
        : filename.includes("/c1/") || filename.includes("/c2/")
          ? "../../../types"
          : "../../../types"
  }"

export const lesson${lessonNumber}: Lesson = {
  title: "${lessonName}",
  grammar: {
    title: "Basic Structure",
    explanation: "Lesson content to be completed.",
    examples: ["Example 1", "Example 2"],
    commonMistakes: [
      {
        incorrect: "Incorrect form",
        correct: "Correct form",
        explanation: "Explanation needed"
      }
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "Question?",
      options: ["Option 1", "Option 2"],
      answer: "Option 1"
    }
  },
  vocabulary: [
    {
      item: "term1",
      explanation: "Definition needed",
      example: "Example usage"
    },
    {
      item: "term2",
      explanation: "Definition needed",
      example: "Example usage"
    }
  ],
  scenario: "Scenario description to be completed.",
  speaking: "Speaking practice content to be completed.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [],
  compoundWords: [],
  didYouKnow: "Interesting fact to be added."
};
`

  return stub
}

let successCount = 0
let errorCount = 0

for (const file of incompleteFiles) {
  try {
    const stub = generateLessonStub(file)
    if (stub) {
      fs.writeFileSync(file, stub, "utf8")
      console.log(`✓ Generated stub for: ${path.basename(file)}`)
      successCount++
    } else {
      console.error(`✗ Failed to generate stub for: ${file}`)
      errorCount++
    }
  } catch (error) {
    console.error(`✗ Error processing ${file}: ${error.message}`)
    errorCount++
  }
}

console.log(`\n=== SUMMARY ===`)
console.log(`Successfully generated: ${successCount} stubs`)
console.log(`Errors: ${errorCount}`)

if (successCount > 0) {
  console.log(`\n=== NEXT STEPS ===`)
  console.log(`1. Run validation: node scripts/validate-lessons.cjs`)
  console.log(`2. Fill in actual lesson content for the stub files`)
  console.log(`3. Test application loading`)
}
