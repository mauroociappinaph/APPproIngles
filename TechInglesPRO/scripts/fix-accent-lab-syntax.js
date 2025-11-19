#!/usr/bin/env node

import fs from "fs"
import { readdirSync, statSync } from "fs"
import path from "path"

/**
 * Script to fix malformed globalAccentLab array syntax in lesson files
 * Fixes the common error where arrays end with }; instead of },
 */

// Function to find all .ts files in data directory recursively
function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = readdirSync(dirPath)

  files.forEach((file) => {
    const filePath = path.join(dirPath, file)
    if (statSync(filePath).isDirectory()) {
      arrayOfFiles = getAllFiles(filePath, arrayOfFiles)
    } else if (file.endsWith(".ts") && file.startsWith("lesson")) {
      arrayOfFiles.push(filePath)
    }
  })

  return arrayOfFiles
}

// Function to fix globalAccentLab array syntax
function fixAccentLabSyntax(content) {
  // Pattern to match the malformed globalAccentLab ending: }; followed by ],
  // This is the common syntax error where semicolon is used instead of comma
  const pattern = /}\s*;\s*]\s*,?\s*}/g

  if (pattern.test(content)) {
    return content.replace(pattern, "}\n  ],\n}")
  }

  return content
}

// Main function
async function main() {
  console.log(
    "🔧 Finding lesson files with malformed globalAccentLab syntax...",
  )

  const lessonFiles = getAllFiles("data")
  console.log(`📝 Found ${lessonFiles.length} lesson files`)

  let fixed = 0
  let processed = 0

  for (const filePath of lessonFiles) {
    processed++
    try {
      const content = fs.readFileSync(filePath, "utf8")

      // Check if file has malformed globalAccentLab syntax
      if (
        content.includes("globalAccentLab: [") &&
        content.match(/}\s*;\s*]\s*,?\s*}/)
      ) {
        console.log(`🔄 Fixing ${filePath}...`)

        const fixedContent = fixAccentLabSyntax(content)

        // Only write if content changed
        if (fixedContent !== content) {
          fs.writeFileSync(filePath, fixedContent, "utf8")
          console.log(`✅ Fixed ${filePath}`)
          fixed++
        }
      }
    } catch (error) {
      console.warn(`❌ Error processing ${filePath}:`, error.message)
    }
  }

  console.log(`\n📊 Summary:`)
  console.log(`📝 Files processed: ${processed}`)
  console.log(`🔧 Files fixed: ${fixed}`)
}

// Run if called directly
main().catch((error) => {
  console.error("Fatal error:", error)
  process.exit(1)
})
