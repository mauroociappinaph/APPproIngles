#!/usr/bin/env node

import fs from "fs"
import { readdirSync, statSync } from "fs"
import path from "path"

/**
 * Script to fix all remaining syntax errors in lesson files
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

// Function to fix various syntax errors
function fixSyntaxErrors(content) {
  let modified = false

  // 1. Fix array syntax: }; ] , } → }, ] , }
  if (content.match(/}\s*;\s*]\s*,?\s*}/)) {
    content = content.replace(/}\s*;\s*]\s*,?\s*}/g, "}\n  ],\n}")
    modified = true
  }

  // 2. Fix extra closing brace before array close
  if (content.match(/},\s*}\s*]\s*,?\s*}/)) {
    content = content.replace(/},\s*}\s*]\s*,?\s*}/g, "},\n  ],\n}")
    modified = true
  }

  // 3. Fix functional chunks: inline chunks without proper structure
  // Pattern: { chunk: "...", usage: "..." }, → proper chunks array structure
  const chunksPattern =
    /functionalChunks:\s*{\s*title:\s*"[^"]*",\s*chunks:\s*\[([\s\S]*?)\]\s*}/
  if (chunksPattern.test(content)) {
    const chunksMatch = content.match(chunksPattern)
    if (chunksMatch) {
      const chunksContent = chunksMatch[1]
      // If chunks content has inline objects without proper structure, fix them
      if (chunksContent.includes("chunk:")) {
        // Fix inline objects in chunks array
        let fixedChunks = chunksContent.replace(
          /{ chunk: "([^"]*)", usage: "([^"]*)" },?\s*/g,
          '        {\n          chunk: "$1",\n          usage: "$2"\n        },',
        )
        // Remove trailing comma if present
        fixedChunks = fixedChunks.replace(/,(\s*]\s*})/, "$1")
        content = content.replace(chunksPattern, (match) => {
          const titleMatch = match.match(/title:\s*"([^"]*)"/);
          const title = titleMatch && titleMatch[1] ? JSON.stringify(titleMatch[1]) : '"Functional Chunks"';
          return `functionalChunks: {\n    title: ${title},\n    chunks: [\n${fixedChunks}\n    ]\n  }`;
        });
        modified = true
      }
    }
  }

  return { content, modified }
}

// Main function
async function main() {
  console.log("🔧 Finding and fixing all syntax errors in lesson files...")

  const lessonFiles = getAllFiles("data")
  console.log(`📝 Found ${lessonFiles.length} lesson files`)

  let fixed = 0
  let processed = 0

  for (const filePath of lessonFiles) {
    processed++
    try {
      const content = fs.readFileSync(filePath, "utf8")

      const { content: fixedContent, modified } = fixSyntaxErrors(content)

      if (modified) {
        fs.writeFileSync(filePath, fixedContent, "utf8")
        console.log(`✅ Fixed ${filePath}`)
        fixed++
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
