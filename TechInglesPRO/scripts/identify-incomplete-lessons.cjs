#!/usr/bin/env node

/**
 * Script to identify truly incomplete lesson files
 */

const fs = require("fs")
const path = require("path")
const { execSync } = require("child_process")

console.log("Identifying incomplete lesson files...")

try {
  const result = execSync('find data -name "*.ts" -path "*/lesson*.ts"', {
    encoding: "utf8",
  })
  const files = result
    .trim()
    .split("\n")
    .filter((f) => f.length > 0)

  console.log(`Found ${files.length} lesson files\n`)

  const incomplete = []
  const valid = []

  for (const file of files) {
    const content = fs.readFileSync(file, "utf8")

    // Check if file is just a partial export without real content
    const hasTitle = content.includes("title:")
    const hasGrammar = content.includes("grammar:")
    const hasVocabulary = content.includes("vocabulary:")
    const hasExport = content.includes("export const")

    // Check for basic structure (not just an empty object)
    const exportLineCount = (content.match(/export const.*Lesson.*=.*{/g) || [])
      .length
    const closingBraceCount = (content.match(/};$/gm) || []).length

    const isTrulyIncomplete =
      !hasTitle ||
      !hasGrammar ||
      !hasVocabulary ||
      content.trim().endsWith("export const lesson") ||
      content.trim().endsWith("export const lesson0") ||
      content.trim().endsWith("export const lesson0:") ||
      content.trim().endsWith("export const lesson0: Lesson") ||
      content.trim().endsWith("export const lesson0: Lesson =") ||
      content.trim().endsWith("export const lesson0: Lesson = {") ||
      content.split("\n").length < 10 // Very short file with minimal content

    if (isTrulyIncomplete) {
      incomplete.push(file)
    } else {
      valid.push(file)
    }
  }

  console.log("=== INCOMPLETE FILES ===")
  incomplete.forEach((file) => console.log(`✗ ${file}`))

  console.log(`\n=== SUMMARY ===`)
  console.log(`Valid files: ${valid.length}`)
  console.log(`Incomplete files: ${incomplete.length}`)

  // Write incomplete files to a file for processing
  if (incomplete.length > 0) {
    fs.writeFileSync("incomplete-lessons.txt", incomplete.join("\n"), "utf8")
    console.log(`\nSaved incomplete files list to: incomplete-lessons.txt`)
  }
} catch (error) {
  console.error("Error:", error.message)
}
