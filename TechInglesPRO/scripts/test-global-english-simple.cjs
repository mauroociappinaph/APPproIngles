#!/usr/bin/env node

/**
 * Simple test for Global English Adaptation module
 */

const fs = require("fs")
const path = require("path")

// Configuration
const MODULE_PATH = "data/cross-cutting/module08-global-english-adaptation"
const LESSONS = [
  "lesson01-choosing-variety.ts",
  "lesson02-functional-chunks.ts",
  "lesson03-real-world-scenarios.ts",
]

let passed = 0
let total = 0

function test(name, result) {
  total++
  const status = result ? "✅" : "❌"

  if (result) passed++
  return status
}

// File existence tests

LESSONS.forEach((lesson) => {
  const exists = fs.existsSync(path.join(MODULE_PATH, lesson))
  test(`${lesson} exists`, exists)
})

LESSONS.forEach((lesson) => {
  try {
    const content = fs.readFileSync(path.join(MODULE_PATH, lesson), "utf8")
    const hasTitle = content.includes("title:")
    const hasGrammar = content.includes("grammar:")
    const hasVocabulary = content.includes("vocabulary:")
    test(`${lesson} structure`, hasTitle && hasGrammar && hasVocabulary)
  } catch (e) {
    test(`${lesson} content`, false, `Error: ${e.message}`)
  }
})

// Variety balance - Different expectations per lesson

const lessonRequirements = {
  "lesson01-choosing-variety.ts": {
    american: [
      "american english",
      "us",
      "silicon valley",
      "story points",
      "icebox",
    ],
    british: ["british english", "uk", "london", "product backlog"],
  },
  "lesson02-functional-chunks.ts": {
    american: ["touch base", "all set", "i'll follow up"],
    british: ["catch-up", "all sorted", "be in touch"],
  },
  "lesson03-real-world-scenarios.ts": {
    american: ["american english", "mvp", "crunch time", "unit economics"],
    british: ["british english", "requirement specification", "enterprise"],
  },
}

LESSONS.forEach((lesson) => {
  try {
    const content = fs
      .readFileSync(path.join(MODULE_PATH, lesson), "utf8")
      .toLowerCase()

    const requirements = lessonRequirements[lesson]
    let amCount = requirements.american.filter((expr) =>
      content.includes(expr),
    ).length
    let brCount = requirements.british.filter((expr) =>
      content.includes(expr),
    ).length

    test(
      `${lesson} American content`,
      amCount > 0,
      `${amCount} expressions found: ${requirements.american.filter((expr) => content.includes(expr)).join(", ")}`,
    )
    test(
      `${lesson} British content`,
      brCount > 0,
      `${brCount} expressions found: ${requirements.british.filter((expr) => content.includes(expr)).join(", ")}`,
    )
  } catch (e) {
    test(`${lesson} variety`, false, `Error: ${e.message}`)
  }
})
