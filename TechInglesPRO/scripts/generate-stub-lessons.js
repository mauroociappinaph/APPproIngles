#!/usr/bin/env node

/**
 * Script para generar archivos stub de lecciones faltantes
 * Lee el reporte de diagnóstico y crea lecciones básicas automáticamente
 */

import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PROJECT_ROOT = path.resolve(__dirname, "..")

/**
 * Plantilla básica para una lección stub
 */
function generateLessonStub(title, grammarTitle = "Grammar Topic") {
  return `import { Lesson } from "../../../types"

export const lessonStub: Lesson = {
  title: "${title}",
  grammar: {
    title: "${grammarTitle}",
    explanation: "This is a placeholder lesson that needs to be completed.",
    usage: "Lesson content will be added in a future update.",
    examples: ["Example content coming soon."],
    commonMistakes: [{
      incorrect: "placeholder",
      correct: "placeholder",
      explanation: "Content to be added"
    }],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "This is ___ placeholder exercise.",
      options: ["a", "an", "the"],
      answer: "a"
    }
  },
  vocabulary: [
    {
      item: "placeholder",
      explanation: "Temporary placeholder content",
      example: "This lesson is coming soon."
    }
  ],
  scenario: "Lesson scenario to be developed.",
  speaking: "Speaking practice content coming soon.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [],
  compoundWords: [],
  didYouKnow: "Interesting fact will be added to this lesson."
}`
}

// Leer el reporte de diagnóstico
const reportPath = path.join(PROJECT_ROOT, "missing-files-report.json")

if (!fs.existsSync(reportPath)) {
  console.error(
    "❌ No se encontró el reporte de diagnóstico. Ejecuta primero: node scripts/diagnose-missing-files.js",
  )
  process.exit(1)
}

const report = JSON.parse(fs.readFileSync(reportPath, "utf-8"))
const missingDataFiles = report.detailedErrors.filter(
  (error) =>
    error.module.includes("/data/") || error.module.includes("../data/"),
)

console.log("📝 Generando lecciones stub...")
console.log(`Encontradas ${missingDataFiles.length} lecciones faltantes`)

let created = 0
let errors = 0

for (const error of missingDataFiles) {
  try {
    // Extraer el path de la lección del error
    const moduleMatch = error.module.match(/(\w+\/\w+\/\w+\/\w+)/)
    if (!moduleMatch) continue

    const lessonPath = moduleMatch[1]
    const filePath = path.join(PROJECT_ROOT, "data", lessonPath + ".ts")

    // Crear directorios si no existen
    const dir = path.dirname(filePath)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }

    // Generar contenido de la lección
    const title =
      lessonPath
        .split("/")
        .pop()
        ?.replace(/-/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase()) || "Lesson"
    const grammarTitle = title + " Grammar"
    const content = generateLessonStub(title, grammarTitle)

    // Escribir archivo
    fs.writeFileSync(filePath, content)
    console.log(`✅ Creada: ${filePath}`)
    created++
  } catch (err) {
    console.error(`❌ Error creando ${error.module}:`, err.message)
    errors++
  }
}

console.log(`\n🎉 Completado!`)
console.log(`📄 Lecciones creadas: ${created}`)
console.log(`❌ Errores: ${errors}`)
console.log(
  `\n💡 Ejecuta nuevamente 'node scripts/diagnose-missing-files.js' para verificar progreso.`,
)

process.exit(errors > 0 ? 1 : 0)
