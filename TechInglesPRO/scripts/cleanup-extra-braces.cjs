#!/usr/bin/env node

/**
 * Cleanup script - removes extra closing braces that were incorrectly added
 */

const fs = require("fs")
const path = require("path")

function findLessonFiles(dirPath, allFiles = []) {
  const items = fs.readdirSync(dirPath)

  for (const item of items) {
    const fullPath = path.join(dirPath, item)
    const stat = fs.statSync(fullPath)

    if (stat.isDirectory()) {
      findLessonFiles(fullPath, allFiles)
    } else if (item.endsWith(".ts") && !item.includes("manifest")) {
      allFiles.push(fullPath)
    }
  }

  return allFiles
}

function cleanupFile(filePath) {
  console.log(`🧹 Cleanup: ${path.basename(filePath)}`)
  const content = fs.readFileSync(filePath, "utf8")
  let cleanedContent = content
  let changed = false

  // Remove duplicate closing structures at the end
  // Pattern: content ending with },\n};\n};
  if (cleanedContent.trim().endsWith("};")) {
    const lines = cleanedContent.split("\n")
    const trimmedLines = lines.map((line) => line.trim())

    // Count closing sequences at the end
    let closingCount = 0
    for (let i = trimmedLines.length - 1; i >= 0; i--) {
      if (trimmedLines[i] === "};" || trimmedLines[i] === "},") {
        closingCount++
      } else {
        break
      }
    }

    // If we have more than 2 closing sequences, it's probably wrong
    if (closingCount > 2) {
      // Find where the actual content should end
      let properEndIndex = lines.length
      for (let i = lines.length - 1; i >= 0; i--) {
        if (lines[i].includes("},") && i > 0) {
          // Find the property that precedes this
          for (let j = i - 1; j >= 0; j--) {
            if (
              !lines[j].trim() ||
              lines[j].includes("}") ||
              lines[j].includes("]")
            ) {
              continue
            }
            if (lines[j + 1].trim() === "},") {
              // This is the natural last property, so keep only one closing after it
              properEndIndex = j + 1 // Keep the }, line
              break
            }
          }
          break
        }
      }

      if (properEndIndex < lines.length) {
        // Remove everything after the proper end
        cleanedContent = lines.slice(0, properEndIndex + 1).join("\n")
        // Add just one closing }; after the last valid property
        if (!cleanedContent.trim().endsWith("};")) {
          cleanedContent += "\n};"
        }
        changed = true
        console.log(`  ✅ Removed extra closing braces`)
      }
    } else if (
      closingCount === 2 &&
      trimmedLines[trimmedLines.length - 2] === "},"
    ) {
      // Pattern:   },\n  };
      // Should be: }
      // But only if there's not supposed to be a } before

      // Check if we have a proper structure before
      let hasValidStructure = false
      for (let i = 0; i < lines.length - 2; i++) {
        const line = lines[i].trim()
        if (
          (line.includes("title:") || line.includes("text:")) &&
          !line.includes("//")
        ) {
          hasValidStructure = true
          break
        }
      }

      if (hasValidStructure) {
        // Replace "},\n};" with just "}"
        const lines = cleanedContent.split("\n")
        while (
          lines.length >= 2 &&
          lines[lines.length - 2].trim() === "}," &&
          lines[lines.length - 1].trim() === "};"
        ) {
          lines.pop() // Remove };
          lines[lines.length - 1] = lines[lines.length - 1].replace(
            /^\s*},?\s*$/,
            "}",
          ) // Change }, to }
        }
        cleanedContent = lines.join("\n")
        changed = true
        console.log(`  ✅ Fixed double closing structure`)
      }
    }
  }

  // Write back if changed
  if (changed && cleanedContent !== content) {
    try {
      fs.writeFileSync(filePath, cleanedContent, "utf8")
      return true
    } catch (err) {
      console.error(`❌ Error writing ${filePath}: ${err.message}`)
      return false
    }
  }

  return false
}

function main() {
  const lessonDir = path.join(__dirname, "..", "data")
  const lessonFiles = findLessonFiles(lessonDir)

  console.log(`\n🧹 Starting cleanup - removing extra closing braces`)
  console.log(`Processing ${lessonFiles.length} files\n`)

  let cleanedCount = 0

  for (const file of lessonFiles) {
    try {
      if (cleanupFile(file)) {
        cleanedCount++
      }
    } catch (err) {
      console.error(`❌ Error processing ${file}: ${err.message}`)
    }
  }

  console.log(`\n🧹 Cleanup Results: ${cleanedCount} files cleaned\n`)
}

if (require.main === module) {
  main()
}
