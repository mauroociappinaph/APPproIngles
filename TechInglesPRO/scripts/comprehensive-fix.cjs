#!/usr/bin/env node

/**
 * Comprehensive Lesson Data Fix Script
 * Fixes all common corruption patterns in lesson files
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

function fixLessonFile(filePath) {
  console.log(`🔧 Processing: ${path.basename(filePath)}`)
  const content = fs.readFileSync(filePath, "utf8")
  let fixedContent = content
  let changed = false

  // Fix 1: Add missing closing braces for lesson objects
  // Many files are missing the final `};`
  if (
    !fixedContent.trim().endsWith("};") &&
    fixedContent.includes("export const lesson")
  ) {
    // More careful check: look for the last complete structure
    const lines = fixedContent.split("\n")
    let lastValidStructureIndex = -1

    // Find the last line that closes a property (ends with },] or ,)
    for (let i = lines.length - 1; i >= 0; i--) {
      const line = lines[i].trim()
      if (
        line.includes("}") ||
        line.includes("]") ||
        (line.endsWith(",") && (line.includes(":") || line.includes("{")))
      ) {
        lastValidStructureIndex = i
        break
      }
    }

    if (lastValidStructureIndex >= 0) {
      // Check if we need to add closing }; after this structure
      const contentAfter = lines
        .slice(lastValidStructureIndex + 1)
        .join("\n")
        .trim()
      if (contentAfter === "" || contentAfter === "};") {
        if (!contentAfter.includes("};")) {
          // Find where to insert the final closing brace
          // Look for the last closing brace in the file
          const lastClosingBraceIndex =
            fixedContent.lastIndexOf("    },") ||
            fixedContent.lastIndexOf("  },")
          if (lastClosingBraceIndex >= 0) {
            const insertPoint = fixedContent.indexOf(
              "\n",
              lastClosingBraceIndex,
            )
            if (insertPoint >= 0) {
              fixedContent =
                fixedContent.slice(0, insertPoint) +
                "\n};" +
                fixedContent.slice(insertPoint)
              changed = true
              console.log(`  ✅ Added missing final closing ;}`)
            }
          }
        }
      }
    }
  }

  // Fix 2: Fix empty comprehension questions
  if (
    fixedContent.includes('"question": ""') ||
    fixedContent.includes('"answer": ""')
  ) {
    fixedContent = fixedContent.replace(
      /\n\s*comprehensionQuestions:\s*\[\s*\{\s*question:\s*"",\s*answer:\s*""\s*\}\s*\]/g,
      '\n        comprehensionQuestions: [\n          {\n            question: "What does the text say?",\n            answer: "Please provide a valid question and answer."\n          }\n        ]',
    )
    changed = true
    console.log(`  ✅ Fixed empty comprehension questions`)
  }

  // Fix 3: Fix malformed readingActivity structures
  if (
    fixedContent.includes("readingActivity: {") &&
    !fixedContent.includes(
      "readingActivity: {\n        comprehensionQuestions:",
    )
  ) {
    // If readingActivity exists but comprehensionQuestions isn't properly indented
    fixedContent = fixedContent.replace(
      /(readingActivity:\s*\{[\s\S]*?)(\n\s*comprehensionQuestions:)/g,
      "$1\n        comprehensionQuestions:",
    )
    changed = true
    console.log(`  ✅ Fixed readingActivity indentation`)
  }

  // Fix 4: Remove duplicate closing braces that might exist
  // Look for multiple `};` at end and reduce to one
  if (fixedContent.match(/\n\}\s*;\s*\n\}\s*;\s*$/m)) {
    fixedContent = fixedContent.replace(/\n\}\s*;\s*\n\}\s*;\s*$/m, "\n};")
    changed = true
    console.log(`  ✅ Removed duplicate closing braces`)
  }

  // If the file doesn't end with a proper structure, this is a deeper corruption
  // For now, we'll only apply the basic fixes

  // Only write if changed
  if (changed && fixedContent !== content) {
    try {
      fs.writeFileSync(filePath, fixedContent, "utf8")
      return true
    } catch (err) {
      console.error(`❌ Error writing ${filePath}: ${err.message}`)
      return false
    }
  }

  return false
}

function validateLessonStructure(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf8")

    // Basic validation checks
    let issues = []

    if (!content.includes("import { Lesson } from")) {
      issues.push("Missing Lesson import")
    }

    if (!content.includes("export const lesson")) {
      issues.push("Missing export const lesson declaration")
    }

    if (!content.includes("title:")) {
      issues.push("Missing title property")
    }

    if (!content.trim().endsWith("};")) {
      issues.push("Missing closing };")
    }

    if (issues.length > 0) {
      console.log(
        `⚠️  Validation issues in ${path.basename(filePath)}: ${issues.join(", ")}`,
      )
    }

    return issues.length === 0
  } catch (err) {
    console.error(`❌ Error reading ${filePath}: ${err.message}`)
    return false
  }
}

function main() {
  const lessonDir = path.join(__dirname, "..", "data")
  const lessonFiles = findLessonFiles(lessonDir)

  console.log(`\n🚀 Starting comprehensive lesson data fix`)
  console.log(`Found ${lessonFiles.length} lesson files to process\n`)

  let fixedCount = 0
  let validCount = 0
  let errorCount = 0

  for (const file of lessonFiles) {
    try {
      // First, check if fix is needed
      if (!validateLessonStructure(file)) {
        // Apply fixes
        if (fixLessonFile(file)) {
          fixedCount++
        }
      } else {
        validCount++
      }
    } catch (err) {
      console.error(`❌ Error processing ${file}: ${err.message}`)
      errorCount++
    }
  }

  console.log(`\n📊 Fix Results:`)
  console.log(`   ✅ Fixed: ${fixedCount} files`)
  console.log(`   ✅ Already valid: ${validCount} files`)
  console.log(`   ❌ Errors: ${errorCount} files`)
  console.log(`   📁 Total processed: ${lessonFiles.length} files`)

  // Final validation check
  if (fixedCount > 0) {
    console.log(`\n🔍 Running final validation check...`)
    let stillInvalidCount = 0

    for (const file of lessonFiles) {
      if (!validateLessonStructure(file)) {
        stillInvalidCount++
      }
    }

    console.log(`   ✅ Files still invalid: ${stillInvalidCount}`)
  }

  const success = fixedCount > 0 && errorCount === 0
  console.log(
    `\n${success ? "🎉" : "⚠️"} ${success ? "Fix completed successfully!" : "Some issues remain"}\n`,
  )

  return success
}

if (require.main === module) {
  main()
}
