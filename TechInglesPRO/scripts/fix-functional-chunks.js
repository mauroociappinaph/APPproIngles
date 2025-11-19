#!/usr/bin/env node

import fs from "fs"
import { readdirSync, statSync } from "fs"
import path from "path"

/**
 * Script to fix malformed functionalChunks structures in lesson files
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

// Function to fix functionalChunks structure
function fixFunctionalChunks(content) {
  // Pattern to match malformed functionalChunks after didYouKnow
  const pattern =
    /didYouKnow:\s*"([^"]*?)"\s*\.\s*"([^"]*?)"\s*\.\s*"([^"]*?)"\s*\.\s*"([^"]*)"[^}]*?\s*,\s*\s*{\s*chunk:\s*"([^"]*)",\s*usage:\s*"([^"]*)"\s*},\s*\s*{\s*chunk:\s*"([^"]*)",\s*usage:\s*"([^"]*)"\s*},\s*\s*{\s*chunk:\s*"([^"]*)",\s*usage:\s*"([^"]*)"\s*}\s*,?\s*\s*]/g

  if (pattern.test(content)) {
    return content.replace(
      pattern,
      (
        match,
        didYouKnow1,
        didYouKnow2,
        didYouKnow3,
        didYouKnow4,
        titleText,
        chunk1,
        usage1,
        chunk2,
        usage2,
        chunk3,
        usage3,
      ) => {
        // Extract title from the text - looking for "Functional Chunks: " pattern
        const titleMatch = match.match(/Functional Chunks:\s*([^"*}]*)/)
        const title = titleMatch ? titleMatch[1].trim() : "Functional Chunks"

        return `didYouKnow: "${didYouKnow1}${didYouKnow2}${didYouKnow3}${didYouKnow4}",
    functionalChunks: {
      title: "${title}",
      chunks: [
        {
          chunk: "${chunk1}",
          usage: "${usage1}"
        },
        {
          chunk: "${chunk2}",
          usage: "${usage2}"
        },
        {
          chunk: "${chunk3}",
          usage: "${usage3}"
        }
      ]
    }`
      },
    )
  }

  return content
}

// Main function
async function main() {
  console.log("🔧 Finding lesson files with malformed functionalChunks...")

  const lessonFiles = getAllFiles("data")
  console.log(`📝 Found ${lessonFiles.length} lesson files`)

  let fixed = 0
  let processed = 0

  for (const filePath of lessonFiles) {
    processed++
    try {
      const content = fs.readFileSync(filePath, "utf8")

      // Check if file has malformed functionalChunks
      if (
        content.includes("Functional Chunks:") &&
        !content.includes("functionalChunks: {")
      ) {
        console.log(`🔄 Fixing ${filePath}...`)

        const fixedContent = fixFunctionalChunks(content)

        // Only write if content changed
        if (fixedContent !== content) {
          fs.writeFileSync(filePath, fixedContent, "utf8")
          console.log(`✅ Fixed ${filePath}`)
          fixed++
        } else {
          console.log(`⚠️ No changes needed for ${filePath}`)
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
