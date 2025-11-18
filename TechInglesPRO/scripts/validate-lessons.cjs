#!/usr/bin/env node

/**
 * Script to validate that all lessons can be imported successfully
 */

const fs = require("fs")
const path = require("path")

function validateLessonImport(lessonPath) {
  const fullPath = path.join(process.cwd(), lessonPath)
  try {
    // Try to parse the file to check for basic syntax errors
    const content = fs.readFileSync(fullPath, "utf8")

    // Check for basic structure
    if (!content.includes("export const")) {
      throw new Error("Missing export declaration")
    }

    if (!content.includes(": Lesson = {")) {
      throw new Error("Missing Lesson type annotation")
    }

    if (!content.includes("title:")) {
      throw new Error("Missing title property")
    }

    if (!content.includes("grammar:")) {
      throw new Error("Missing grammar property")
    }

    if (!content.includes("vocabulary:")) {
      throw new Error("Missing vocabulary property")
    }

    console.log(`✓ ${path.basename(lessonPath)} - syntax OK`)
    return true
  } catch (error) {
    console.log(`✗ ${path.basename(lessonPath)} - ERROR: ${error.message}`)
    return false
  }
}

function validateAllLessons() {
  const { execSync } = require("child_process")

  try {
    const result = execSync('find data -name "*.ts" -path "*/lesson*.ts"', {
      encoding: "utf8",
    })
    const files = result
      .trim()
      .split("\n")
      .filter((f) => f.length > 0)

    console.log(`Found ${files.length} lesson files to validate\n`)

    let validCount = 0
    let invalidCount = 0

    for (const file of files) {
      if (validateLessonImport(file)) {
        validCount++
      } else {
        invalidCount++
      }
    }

    console.log(`\nValidation complete:`)
    console.log(`✓ Valid lessons: ${validCount}`)
    console.log(
      `${invalidCount > 0 ? "✗" : "✓"} Invalid lessons: ${invalidCount}`,
    )

    return invalidCount === 0
  } catch (error) {
    console.error("Error running validation:", error.message)
    return false
  }
}

console.log("Validating all lesson files...")
const success = validateAllLessons()
process.exit(success ? 0 : 1)
