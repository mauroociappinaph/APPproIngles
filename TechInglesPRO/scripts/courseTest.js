#!/usr/bin/env node

/**
 * Test script to verify lesson loading fixes
 */

// Simulate dynamic import behavior
async function testDynamicImport(lessonPath) {
  const filePath = `../data/${lessonPath}.ts`

  try {
    // Dynamic import is async in Node.js with --loader flag
    // For this test, just check if file exists
    const fs = await import("fs")

    if (fs.existsSync(new URL(filePath, import.meta.url).pathname)) {
      return true
    } else {
      return false
    }
  } catch (error) {
    return false
  }
}

async function runTests() {
  const testPaths = [
    "a1/module01-getting-started/lesson03-numbers-dates-schedules",
    "a1/module01-getting-started/lesson01-greetings-introductions",
    "c1/module13-technical-leadership/lesson01-managing-teams",
  ]

  let successCount = 0

  for (const path of testPaths) {
    if (await testDynamicImport(path)) {
      successCount++
    }
  }

  if (successCount === testPaths.length) {
    process.exit(0)
  } else {
    process.exit(1)
  }
}

runTests()
