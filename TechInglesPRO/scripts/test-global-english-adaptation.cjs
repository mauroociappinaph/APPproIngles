#!/usr/bin/env node

/**
 * Comprehensive test suite for Global English Adaptation module
 * Tests content validation, interactive exercises, and variety framework
 */

import fs from "fs"
import path from "path"

console.log("🧪 Testing Global English Adaptation Module...\n")

// Test configuration
const MODULE_PATH = "data/cross-cutting/module08-global-english-adaptation"
const LESSONS = [
  "lesson01-choosing-variety.ts",
  "lesson02-functional-chunks.ts",
  "lesson03-real-world-scenarios.ts",
]

let testsPassed = 0
let testsTotal = 0

function logTest(testName, result, details = "") {
  testsTotal++
  const status = result ? "✅" : "❌"
  console.log(`${status} ${testName}`)
  if (details) console.log(`   📝 ${details}`)
  if (result) testsPassed++
  return result
}

// ==========================================
// 🧪 TESTS DE EJERCICIOS INTERACTIVOS
// ==========================================

function testInteractiveExercises() {
  console.log("🎯 Testing Interactive Exercises...\n")

  const exerciseTests = [
    {
      lesson: "lesson01-choosing-variety.ts",
      expected: {
        type: "scenario-choice",
        answer:
          "Use neutral, clear terms like 'task tracking' and 'project planning'",
      },
    },
    {
      lesson: "lesson02-functional-chunks.ts",
      expected: {
        type: "fill-in-the-blank",
        answer: "touch",
      },
    },
    {
      lesson: "lesson03-real-world-scenarios.ts",
      expected: {
        type: "scenario-application",
        answer:
          "Stick purely to American startup terminology: 'MVP', 'scalability', 'unit economics'",
      },
    },
  ]

  exerciseTests.forEach(({ lesson, expected }) => {
    try {
      const content = fs.readFileSync(path.join(MODULE_PATH, lesson), "utf8")
      const hasExercise = content.includes("interactiveExercise:")
      const hasType =
        content.includes(`type: "${expected.type}"`) ||
        content.includes(`type: '${expected.type}'`)
      const hasAnswer =
        content.includes(`answer: "${expected.answer}"`) ||
        content.includes(`answer: '${expected.answer}'`)

      logTest(`${lesson} has interactive exercise`, hasExercise)
      logTest(
        `${lesson} exercise type is correct`,
        hasType,
        `Expected: ${expected.type}`,
      )
      logTest(
        `${lesson} exercise answer is correct`,
        hasAnswer,
        `Expected answer found: ${hasAnswer}`,
      )
    } catch (e) {
      logTest(`${lesson} exercise test`, false, `Error: ${e.message}`)
    }
  })
}

// ==========================================
// 📝 TESTS DEL FRAMEWORK VARIETAL
// ==========================================

function testVarietalFramework() {
  console.log("\n🇺🇸🇬🇧 Testing Varietal Framework...\n")

  const americanExpressions = [
    "touch base",
    "all set",
    "story points",
    "bandwidth",
    "icebox",
    "MVP",
    "crunch time",
  ]
  const britishExpressions = [
    "catch-up",
    "all sorted",
    "product backlog",
    "be in touch",
    "requirement specification",
  ]
  const falseFriends = ["table", "period/full stop"]

  LESSONS.forEach((lesson) => {
    try {
      const content = fs
        .readFileSync(path.join(MODULE_PATH, lesson), "utf8")
        .toLowerCase()

      let americanCount = 0
      let britishCount = 0
      let falseFriendCount = 0

      americanExpressions.forEach((expr) => {
        if (content.includes(expr.toLowerCase())) americanCount++
      })

      britishExpressions.forEach((expr) => {
        if (content.includes(expr.toLowerCase())) britishCount++
      })

      falseFriends.forEach((ff) => {
        if (content.includes(ff.split("/")[0])) falseFriendCount++
      })

      const totalExpressions = americanCount + britishCount
      const balance =
        totalExpressions > 0
          ? Math.min(americanCount, britishCount) /
            Math.max(americanCount, britishCount)
          : 0

      logTest(
        `${lesson} has American expressions`,
        americanCount > 0,
        `${americanCount} found`,
      )
      logTest(
        `${lesson} has British expressions`,
        britishCount > 0,
        `${britishCount} found`,
      )
      logTest(
        `${lesson} balance ratio`,
        balance >= 0.5,
        `Ratio: ${(balance * 100).toFixed(1)}%`,
      )
      logTest(
        `${lesson} false friends covered`,
        falseFriendCount > 0,
        `${falseFriendCount} identified`,
      )
    } catch (e) {
      logTest(`${lesson} variety test`, false, `Error: ${e.message}`)
    }
  })
}

// ==========================================
// 📊 TESTS DE COBERTURA DE CONTENIDO
// ==========================================

function testContentCoverage() {
  console.log("\n📊 Testing Content Coverage...\n")

  let totalAmerican = 0
  let totalBritish = 0
  let totalUniversal = 0

  const industryCoverage = new Set()
  const scenarioCoverage = new Set()

  LESSONS.forEach((lesson) => {
    try {
      const content = fs
        .readFileSync(path.join(MODULE_PATH, lesson), "utf8")
        .toLowerCase()

      // Count variety mentions
      const americanMentions = (content.match(/american/gi) || []).length
      const britishMentions = (content.match(/british/gi) || []).length
      const universalMentions = (
        content.match(/universal|neutral|standard|global/gi) || []
      ).length

      totalAmerican += americanMentions
      totalBritish += britishMentions
      totalUniversal += universalMentions

      // Industry coverage
      ;[
        "startup",
        "enterprise",
        "consulting",
        "london",
        "silicon valley",
        "multinational",
      ].forEach((industry) => {
        if (content.includes(industry)) industryCoverage.add(industry)
      })

      // Scenario coverage
      ;[
        "meeting",
        "presentation",
        "email",
        "interview",
        "documentation",
        "colleagues",
      ].forEach((scenario) => {
        if (content.includes(scenario)) scenarioCoverage.add(scenario)
      })
    } catch (e) {
      logTest(`${lesson} coverage test`, false, `Error: ${e.message}`)
    }
  })

  // Summary tests
  const totalVarietyMentions = totalAmerican + totalBritish + totalUniversal
  const balance =
    totalVarietyMentions > 0
      ? Math.min(totalAmerican, totalBritish) /
        Math.max(totalAmerican, totalBritish)
      : 0

  logTest(
    "Industry coverage",
    industryCoverage.size >= 4,
    `Covered: ${industryCoverage.size} (${Array.from(industryCoverage).join(", ")})`,
  )
  logTest(
    "Scenario coverage",
    scenarioCoverage.size >= 3,
    `Covered: ${scenarioCoverage.size} (${Array.from(scenarioCoverage).join(", ")})`,
  )
  logTest(
    "Overall balance ratio",
    balance >= 0.6,
    `American: ${totalAmerican}, British: ${totalBritish}, Universal: ${totalUniversal} (Ratio: ${(balance * 100).toFixed(1)}%)`,
  )
}

// ==========================================
// 🔧 TESTS DE INTEGRACIÓN DEL MÓDULO
// ==========================================

function testModuleIntegration() {
  console.log("\n🔗 Testing Module Integration...\n")

  // Test 1: Module in main manifest
  try {
    const manifestContent = fs.readFileSync(
      "data/cross-cutting/manifest.ts",
      "utf8",
    )
    const hasModule = manifestContent.includes("Global English Adaptation")
    const hasLessons = LESSONS.every((lesson) =>
      manifestContent.includes(lesson.replace(".ts", "")),
    )

    logTest("Module in main manifest", hasModule)
    logTest("All lessons referenced", hasLessons)
  } catch (e) {
    logTest("Manifest integration test", false, `Error: ${e.message}`)
  }

  // Test 2: File structure
  LESSONS.forEach((lesson) => {
    const exists = fs.existsSync(path.join(MODULE_PATH, lesson))
    logTest(`${lesson} exists`, exists)
  })

  // Test 3: Basic module structure
  LESSONS.forEach((lesson) => {
    try {
      const content = fs.readFileSync(path.join(MODULE_PATH, lesson), "utf8")
      const requiredProps = [
        "title:",
        "grammar:",
        "vocabulary:",
        "compoundWords:",
      ]
      const hasAllProps = requiredProps.every((prop) => content.includes(prop))

      logTest(`${lesson} has required properties`, hasAllProps)
    } catch (e) {
      logTest(`${lesson} structure test`, false, `Error: ${e.message}`)
    }
  })
}

// ==========================================
// 🔍 TESTS DE VALIDACIÓN DEL CONTENIDO
// ==========================================

function testContentValidation() {
  console.log("\n🔍 Running Content Validation...\n")

  LESSONS.forEach((lesson) => {
    try {
      const content = fs.readFileSync(path.join(MODULE_PATH, lesson), "utf8")

      // Check for basic structural elements
      const hasTitle = content.includes("title:")
      const hasGrammarSection = content.includes("grammar: {")
      const hasVocabulary = content.includes("vocabulary: [")
      const hasCompoundWords = content.includes("compoundWords: [")
      const hasExport =
        content.includes("export const lesson") ||
        content.includes("export const lesson01")

      logTest(`${lesson} has title`, hasTitle)
      logTest(`${lesson} has grammar section`, hasGrammarSection)
      logTest(`${lesson} has vocabulary`, hasVocabulary)
      logTest(`${lesson} has compound words array`, hasCompoundWords)
      logTest(`${lesson} has proper export`, hasExport)

      // Type checking (basic)
      const hasValidSpeakingMode =
        content.includes('speakingPracticeMode: "conversation"') ||
        content.includes('speakingPracticeMode: "feedback"')

      logTest(`${lesson} has valid speaking mode`, hasValidSpeakingMode)
    } catch (e) {
      logTest(`${lesson} validation test`, false, `Error: ${e.message}`)
    }
  })
}

// ==========================================
// 🎯 EJECUTAR TODOS LOS TESTS
// ==========================================

async function runAllTests() {
  console.log("🚀 Starting Global English Adaptation Test Suite\n")

  testInteractiveExercises()
  testVarietalFramework()
  testContentCoverage()
  testModuleIntegration()
  testContentValidation()

  // Final results
  console.log("\n" + "=".repeat(50))
  console.log("📊 TEST RESULTS SUMMARY")
  console.log("=".repeat(50))
  console.log(
    `✅ Tests Passed: ${testsPassed}/${testsTotal} (${((testsPassed / testsTotal) * 100).toFixed(1)}%)`,
  )

  if (testsPassed === testsTotal) {
    console.log("🎉 All tests passed! Module is production-ready.")
    process.exit(0)
  } else {
    console.log("⚠️  Some tests failed. Review and fix before deployment.")
    process.exit(1)
  }
}

runAllTests().catch((error) => {
  console.error("❌ Test suite failed with error:", error)
  process.exit(1)
})
