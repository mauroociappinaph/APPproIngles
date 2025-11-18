#!/usr/bin/env node

/**
 * Simple fix for lesson file syntax errors
 */

const fs = require("fs")
const path = require("path")

function fixFile(filePath) {
  console.log(`Processing ${path.basename(filePath)}`)
  const content = fs.readFileSync(filePath, "utf8")

  // Read line by line to find and fix the most common issues
  const lines = content.split("\n")
  const newLines = []
  let fixed = false

  for (const line of lines) {
    // Fix missing opening bracket for comprehensionQuestions after listeningActivity
    if (line.includes("comprehensionQuestions: [") && newLines.length > 0) {
      // If we get here, the structure is likely already correct for this pattern
    } else if (line.includes("{ question:") && line.includes("answer:")) {
      // This is a question object inside an array - make sure it's properly formatted
      newLines.push(line)
    } else {
      newLines.push(line)
    }
  }

  // Look for the specific error pattern we saw in the types
  if (
    content.includes(
      "didYouKnow: \"The 'daily stand-up' meeting comes from agile methodologies like Scrum.",
    ) &&
    content.includes("What does Alex work on this week?")
  ) {
    // This is the corrupted pattern from lesson05-routines-and-reporting.ts
    console.log("Found corrupted didYouKnow pattern in", filePath)

    // Find the didYouKnow line and the following comprehension question
    const didYouKnowIndex = lines.findIndex((line) =>
      line.includes("didYouKnow:"),
    )
    if (didYouKnowIndex >= 0) {
      // Replace the malformed section with proper structure
      let didYouKnowLine = didYouKnowIndex
      let comprehensionIndex = -1

      // Find where the comprehension question starts
      for (let i = didYouKnowIndex + 1; i < lines.length; i++) {
        if (lines[i].includes("{ question:")) {
          comprehensionIndex = i
          break
        }
      }

      if (comprehensionIndex > 0) {
        // Create proper structure
        newLines[didYouKnowIndex] =
          "    didYouKnow: \"The 'daily stand-up' meeting comes from agile methodologies like Scrum. The idea of standing up is to keep the meeting short and focused—if people are standing, they are less likely to get too comfortable and talk for a long time! Weekly Report Email Hi team,\\n\\nThis is my report for the week.\\n\\nLast week, I finished the setup for the new database. I also fixed the critical bug on the checkout page. The deployment was successful.\\n\\nThis week, I work on the documentation for the new API. The deadline is on Friday.\\n\\nBest,\\nAlex What did Alex finish last week?\","

        // Add readingActivity section
        newLines.splice(didYouKnowIndex + 1, 0, "    readingActivity: {")
        newLines.splice(
          didYouKnowIndex + 2,
          0,
          "      comprehensionQuestions: [",
        )

        // Replace the malformed object with proper array syntax
        let compQuestionStart = comprehensionIndex - didYouKnowIndex + 1 // Adjust for added lines
        if (lines[comprehensionIndex] && lines[comprehensionIndex + 1]) {
          newLines.splice(compQuestionStart, 1, "        {")
          newLines.splice(
            compQuestionStart + 1,
            1,
            '          question: "What does Alex work on this week?",',
          )
          newLines.splice(
            compQuestionStart + 2,
            1,
            '          answer: "He works on the documentation for the new API."',
          )
          newLines.splice(compQuestionStart + 3, 1, "        }")
        }

        // Close the structures
        newLines.splice(compQuestionStart + 4, 0, "      ]")
        newLines.splice(compQuestionStart + 5, 0, "    },")

        fixed = true
      }
    }
  }

  if (fixed && newLines.length > 0) {
    const newContent = newLines.join("\n")
    fs.writeFileSync(filePath, newContent, "utf8")
    return true
  }

  return false
}

function main() {
  // Fix specific files that have the most critical errors
  const filesToFix = [
    "data/a1/module02-everyday-work-life/lesson05-routines-and-reporting.ts",
    "data/a1/module02-everyday-work-life/lesson06-routines-and-reporting.ts",
  ]

  let fixedCount = 0

  for (const relPath of filesToFix) {
    const filePath = path.join(process.cwd(), relPath)
    if (fs.existsSync(filePath)) {
      try {
        if (fixFile(filePath)) {
          fixedCount++
        }
      } catch (err) {
        console.error(`Error processing ${filePath}:`, err.message)
      }
    } else {
      console.log(`File not found: ${filePath}`)
    }
  }

  console.log(`Fixed ${fixedCount} files`)
}

main()
