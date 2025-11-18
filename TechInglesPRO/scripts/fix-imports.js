#!/usr/bin/env node

/* eslint-disable no-console */
/* eslint-disable no-undef */

/**
 * Script to fix import path issues in lesson files
 * Replaces ../../../../types imports with @/types
 */

import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PROJECT_ROOT = path.resolve(__dirname, "..")

function fixImportInFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, "utf-8")

    // Replace relative imports with @ imports
    const updatedContent = content.replace(
      /import\s+{([^}]+)}\s+from\s+['"]\.\.\/\.\.\/\.\.\/\.\.\/types['"]/g,
      `import {$1} from '@/types'`,
    )

    if (updatedContent !== content) {
      fs.writeFileSync(filePath, updatedContent)
      console.log(`✅ Fixed: ${filePath}`)
      return true
    }
    return false
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message)
    return false
  }
}

function findAndFixFiles() {
  let fixedCount = 0
  let errorCount = 0

  // Find all lesson files in data directory
  const dataDir = path.join(PROJECT_ROOT, "data")

  function processDirectory(dirPath) {
    const items = fs.readdirSync(dirPath)

    for (const item of items) {
      const itemPath = path.join(dirPath, item)
      const stat = fs.statSync(itemPath)

      if (
        stat.isDirectory() &&
        !item.startsWith(".") &&
        item !== "node_modules"
      ) {
        processDirectory(itemPath)
      } else if (stat.isFile() && item.endsWith(".ts")) {
        if (fixImportInFile(itemPath)) {
          fixedCount++
        }
      }
    }
  }

  console.log("Searching for files with import issues...")
  processDirectory(dataDir)

  console.log(`\n🎉 Import fix complete!`)
  console.log(`📄 Files fixed: ${fixedCount}`)
  console.log(`❌ Errors: ${errorCount}`)

  return { fixedCount, errorCount }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const result = findAndFixFiles()

  if (result.errorCount > 0) {
    process.exit(1)
  }
}

export { findAndFixFiles }
