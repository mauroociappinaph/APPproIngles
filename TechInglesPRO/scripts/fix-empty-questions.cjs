#!/usr/bin/env node

/**
 * Script to fix lessons with empty comprehension questions
 * Removes readingActivity sections that have empty question/answer pairs
 */

const fs = require("fs")
const path = require("path")
const { execSync } = require("child_process")

function fixFile(filePath) {
  console.log(`Processing ${path.basename(filePath)}`)
  const content = fs.readFileSync(filePath, "utf8")

  // Check if file has empty questions
  let hasEmptyQuestions = false
  const lines = content.split("\n")

  // Look for readingActivity with empty comprehensionQuestions
  if (
    content.includes("readingActivity:") &&
    content.includes('question: ""') &&
    content.includes('answer: ""')
  ) {
    hasEmptyQuestions = true
    console.log(`  Found empty questions in ${path.basename(filePath)}`)
  }

  if (!hasEmptyQuestions) {
    return false
  }

  // Remove the entire readingActivity section if it has empty questions
  let newContent = content

  // More precise regex to match readingActivity with empty questions
  const emptyReadingActivityRegex =
    /,\s*readingActivity:\s*\{\s*title:\s*".*",\s*text:\s*".*",\s*comprehensionQuestions:\s*\[\s*\{\s*question:\s*"",\s*answer:\s*""\s*\}\s*\]\s*\}\s*,?/g

  if (emptyReadingActivityRegex.test(newContent)) {
    newContent = newContent.replace(emptyReadingActivityRegex, ",")
    console.log(
      `  Removed empty readingActivity from ${path.basename(filePath)}`,
    )

    // Clean up double commas
    newContent = newContent.replace(/,(\s*),/g, ",")

    // Clean up trailing comma before closing brace
    newContent = newContent.replace(/,(\s*)\}/g, "\n}")

    fs.writeFileSync(filePath, newContent, "utf8")
    return true
  }

  // If simple replacement didn't work, try a more aggressive approach
  const titleIndex = lines.findIndex((line) =>
    line.includes("readingActivity:"),
  )
  if (titleIndex >= 0) {
    const comprehensionIndex = lines.findIndex(
      (line, i) => i > titleIndex && line.includes("comprehensionQuestions:"),
    )
    if (comprehensionIndex >= 0) {
      // Find the end of the comprehensionQuestions array
      let endIndex = comprehensionIndex + 1
      let braceCount = 0
      let bracketCount = 0

      for (let i = comprehensionIndex; i < lines.length; i++) {
        const line = lines[i]
        if (line.includes("{")) braceCount++
        if (line.includes("}")) braceCount--
        if (line.includes("[")) bracketCount++
        if (line.includes("]")) bracketCount--

        if (braceCount === 0 && bracketCount === 0 && line.includes("}")) {
          endIndex = i + 1
          break
        }
      }

      // Remove from titleIndex to endIndex
      const linesBefore = lines.slice(0, titleIndex)
      const linesAfter = lines.slice(endIndex)

      // Remove the comma from the previous line if it exists
      if (
        linesBefore.length > 0 &&
        linesBefore[linesBefore.length - 1].trim().startsWith(",")
      ) {
        linesBefore[linesBefore.length - 1] = linesBefore[
          linesBefore.length - 1
        ].replace(/,$/, "")
      }

      const newLines = [...linesBefore, ...linesAfter]
      newContent = newLines.join("\n")

      console.log(
        `  Aggressively removed readingActivity from ${path.basename(filePath)}`,
      )
      fs.writeFileSync(filePath, newContent, "utf8")
      return true
    }
  }

  return false
}

function findAndFixEmptyQuestions() {
  // Use grep to find files with empty questions
  try {
    const result = execSync(
      'find data -name "*.ts" -exec grep -l \'question: ""\' {} \\;',
      { encoding: "utf8" },
    )
    const files = result
      .trim()
      .split("\n")
      .filter((f) => f.length > 0)

    console.log(`Found ${files.length} files with empty questions`)

    let fixedCount = 0
    for (const relPath of files) {
      try {
        if (fixFile(relPath)) {
          fixedCount++
        }
      } catch (err) {
        console.error(`Error processing ${relPath}:`, err.message)
      }
    }

    console.log(
      `Fixed ${fixedCount} files by removing empty readingActivity sections`,
    )
    return fixedCount
  } catch (error) {
    console.log("No files with empty questions found or grep failed")
    return 0
  }
}

console.log("Starting cleanup of empty comprehension questions...")
findAndFixEmptyQuestions()
console.log("Cleanup completed!")
