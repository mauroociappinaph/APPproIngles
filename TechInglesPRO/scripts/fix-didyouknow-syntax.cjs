#!/usr/bin/env node

/**
 * Fix didYouKnow syntax errors in lesson files
 * Changes multiple strings to single concatenated string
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

function fixDidYouKnowSyntax(filePath) {
  const content = fs.readFileSync(filePath, "utf8")

  // Simple approach: find the broken pattern and replace it with correct structure
  const lines = content.split("\n")
  let newLines = []
  let fixed = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    // Check if we have the broken pattern
    if (
      line.includes("didYouKnow:") &&
      line.includes('"') &&
      line.includes("Reading:")
    ) {
      console.log(`Fixing ${filePath}`)

      // Extract the didYouKnow text
      const didYouKnowMatch = line.match(/didYouKnow:\s*"([^"]*)",/)
      if (!didYouKnowMatch) continue

      const fullText = didYouKnowMatch[1]

      // Split by "Reading:" to get intro and reading content
      const parts = fullText.split(". Reading: ")
      if (parts.length !== 2) continue

      const introText = parts[0] + "."
      const readingContent = parts[1]

      // Get the question/answer from next lines
      let question = "",
        answer = ""
      let j = i + 1

      // Skip empty lines and find the question object
      while (j < lines.length) {
        const nextLine = lines[j].trim()
        if (nextLine.includes("{ question:")) {
          const qMatch = lines[j].match(/question:\s*"([^"]*)/)
          const aMatch = lines[j + 1]?.match(/answer:\s*"([^"]*)/)
          if (qMatch && aMatch) {
            question = qMatch[1]
            answer = aMatch[1]
          }
          break
        }
        j++
      }

      // Replace with corrected structure
      newLines.push(`    didYouKnow: "${introText}",`)
      newLines.push(`    readingActivity: {`)
      newLines.push(
        `      title: "Reading: ${readingContent.split(": ")[0] || "Reading"}",`,
      )
      newLines.push(
        `      text: "${readingContent.split(": ").slice(1).join(": ") || readingContent}",`,
      )
      newLines.push(`      comprehensionQuestions: [`)
      newLines.push(`        {`)
      newLines.push(`          question: "${question}",`)
      newLines.push(`          answer: "${answer}"`)
      newLines.push(`        }`)
      newLines.push(`      ]`)
      newLines.push(`    },`)

      // Skip the broken lines
      while (j < lines.length) {
        if (lines[j].trim() === "],") break
        j++
      }
      i = j // Skip all processed lines
      fixed = true
    } else {
      newLines.push(line)
    }
  }

  if (fixed) {
    fs.writeFileSync(filePath, newLines.join("\n"), "utf8")
    return true
  }

  return false
}

function main() {
  const lessonDir = path.join(__dirname, "..", "data")
  const lessonFiles = findLessonFiles(lessonDir)
  let fixedCount = 0

  for (const file of lessonFiles) {
    try {
      if (fixDidYouKnowSyntax(file)) {
        fixedCount++
      }
    } catch (err) {
      console.error(`Error processing ${file}:`, err.message)
    }
  }

  console.log(`Fixed ${fixedCount} files`)
}

if (require.main === module) {
  main()
}
