#!/usr/bin/env node

/**
 * Test navigation helpers to ensure DRY refactoring works correctly
 */

const {
  getNextPosition,
  getPrevPosition,
  getNavigationBounds,
} = require("./utils/navigationHelpers.ts")

// Mock course structure for testing
const mockLevels = [
  {
    // Level 0
    modules: [
      {
        // Module 0
        lessons: [{ title: "Lesson 1" }, { title: "Lesson 2" }],
      },
      {
        // Module 1
        lessons: [{ title: "Lesson 3" }, { title: "Lesson 4" }],
      },
    ],
  },
  {
    // Level 1
    modules: [
      {
        // Module 0
        lessons: [{ title: "Lesson 5" }],
      },
    ],
  },
]

let passed = 0
let total = 0

function test(name, result) {
  total++
  if (result) passed++
}

// Test next position navigation
const next1 = getNextPosition(mockLevels, { level: 0, module: 0, lesson: 0 })
test(
  "Next lesson in same module",
  next1 && next1.level === 0 && next1.module === 0 && next1.lesson === 1,
)

const next2 = getNextPosition(mockLevels, { level: 0, module: 0, lesson: 1 })
test(
  "Next module in same level",
  next2 && next2.level === 0 && next2.module === 1 && next2.lesson === 0,
)

const next3 = getNextPosition(mockLevels, { level: 0, module: 1, lesson: 1 })
test(
  "Next level",
  next3 && next3.level === 1 && next3.module === 0 && next3.lesson === 0,
)

const next4 = getNextPosition(mockLevels, { level: 1, module: 0, lesson: 0 })
test("Last lesson returns null", next4 === null)

// Test prev position navigation

const prev1 = getPrevPosition(mockLevels, { level: 0, module: 0, lesson: 1 })
test(
  "Prev lesson in same module",
  prev1 && prev1.level === 0 && prev1.module === 0 && prev1.lesson === 0,
)

const prev2 = getPrevPosition(mockLevels, { level: 0, module: 1, lesson: 0 })
test(
  "Prev module in same level",
  prev2 && prev2.level === 0 && prev2.module === 0 && prev2.lesson === 1,
)

const prev3 = getPrevPosition(mockLevels, { level: 1, module: 0, lesson: 0 })
test(
  "Prev level",
  prev3 && prev3.level === 0 && prev3.module === 1 && prev3.lesson === 1,
)

const prev4 = getPrevPosition(mockLevels, { level: 0, module: 0, lesson: 0 })
test("First lesson returns null", prev4 === null)

// Test navigation bounds
const boundsFirst = getNavigationBounds(mockLevels, {
  level: 0,
  module: 0,
  lesson: 0,
})
test(
  "First lesson bounds",
  boundsFirst.isFirst &&
    !boundsFirst.isLast &&
    !boundsFirst.canGoPrev &&
    boundsFirst.canGoNext,
)

const boundsLast = getNavigationBounds(mockLevels, {
  level: 1,
  module: 0,
  lesson: 0,
})
test(
  "Last lesson bounds",
  !boundsLast.isFirst &&
    boundsLast.isLast &&
    boundsLast.canGoPrev &&
    !boundsLast.canGoNext,
)

const boundsMiddle = getNavigationBounds(mockLevels, {
  level: 0,
  module: 0,
  lesson: 1,
})
test(
  "Middle lesson bounds",
  !boundsMiddle.isFirst &&
    !boundsMiddle.isLast &&
    boundsMiddle.canGoPrev &&
    boundsMiddle.canGoNext,
)

// Results
