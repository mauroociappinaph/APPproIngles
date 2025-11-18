#!/usr/bin/env node

/**
 * Script to fix lessons missing export declarations
 */

const fs = require("fs")
const path = require("path")
const { execSync } = require("child_process")

function addExportDeclaration(filePath) {
  console.log(`Fixing ${path.basename(filePath)}`)
  const content = fs.readFileSync(filePath, "utf8")

  // Find the lesson name from path (e.g., lesson03-bug-management.ts -> lesson03)
  const filename = path.basename(filePath)
  const lessonMatch = filename.match(/^(lesson\d+)-/)
  if (!lessonMatch) {
    console.log(`  Could not determine lesson name from filename: ${filename}`)
    return false
  }

  const lessonName = lessonMatch[1]

  // Remove any existing export declarations
  let newContent = content.replace(
    /export const \w+:\s*Lesson\s*=\s*\{/g,
    "export const " + lessonName + ": Lesson = {",
  )

  // If the file starts with content but doesn't have export, add it
  if (!newContent.includes("export const " + lessonName)) {
    // Try to find where the object starts
    const importMatch = newContent.match(/import.*?;\s*\n/)
    const afterImports = importMatch
      ? importMatch.index + importMatch[0].length
      : 0

    const beforeContent = newContent.substring(0, afterImports)
    const afterContent = newContent.substring(afterImports)

    newContent =
      beforeContent +
      "export const " +
      lessonName +
      ": Lesson = {\n" +
      afterContent.trim()
  }

  // Check if we have the right structure now
  if (!newContent.includes("export const " + lessonName + ":")) {
    console.log(`  Failed to add export declaration`)
    return false
  }

  fs.writeFileSync(filePath, newContent, "utf8")
  console.log(`  Added export declaration: ${lessonName}`)
  return true
}

function findAndFixMissingExports() {
  try {
    // Get all lesson files with potential missing exports
    const result = execSync('find data -name "*.ts" -path "*/lesson*.ts"', {
      encoding: "utf8",
    })
    const files = result
      .trim()
      .split("\n")
      .filter((f) => f.length > 0)

    // Read the validation errors and get list of files with missing exports
    const validationResult = execSync(
      'node scripts/validate-lessons.cjs 2>&1 | grep "ERROR: Missing export"',
      { encoding: "utf8" },
    )
    const problematicFiles = validationResult
      .split("\n")
      .map((line) => {
        const match = line.match(/✗ (.+?) - ERROR/)
        return match ? match[1] : null
      })
      .filter((f) => f)
      .map((filename) => {
        // Find matching file path from our list
        return files.find((f) => f.includes(filename))
      })
      .filter((f) => f)

    console.log(`Found ${problematicFiles.length} files with missing exports`)

    let fixedCount = 0
    for (const file of problematicFiles) {
      try {
        if (addExportDeclaration(file)) {
          fixedCount++
        }
      } catch (err) {
        console.error(`Error processing ${file}:`, err.message)
      }
    }

    console.log(`Fixed ${fixedCount} files by adding export declarations`)
    return fixedCount
  } catch (error) {
    console.error("Error in fix process:", error.message)
    return 0
  }
}

console.log("Starting fix for missing export declarations...")
const fixed = findAndFixMissingExports()
console.log("Fix completed!")

if (fixed > 0) {
  console.log("\nRevalidating...")
  // Re-run validation to confirm fixes
  const { spawn } = require("child_process")
  const validateProcess = spawn("node", ["scripts/validate-lessons.cjs"], {
    stdio: "inherit",
  })

  validateProcess.on("close", (code) => {
    console.log(`\nRevalidation ${code === 0 ? "PASSED" : "FAILED"}`)
  })
}
