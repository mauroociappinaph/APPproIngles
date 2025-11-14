#!/usr/bin/env node

/**
 * Script de diagnóstico para identificar archivos faltantes en el proyecto
 * Analiza errores de TypeScript para encontrar imports rotos y archivos inexistentes
 */

import { execSync } from "child_process"
import fs from "fs"
import path from "path"

console.log("🔍 Diagnóstico de archivos faltantes")
console.log("====================================\n")

function runTypeCheck() {
  try {
    const output = execSync("npx tsc --noEmit 2>&1", {
      encoding: "utf-8",
      cwd: process.cwd(),
      maxBuffer: 1024 * 1024 * 10, // 10MB buffer
    })
    return output
  } catch (error) {
    return error.stdout || error.stderr
  }
}

function parseTypeScriptErrors(output) {
  const errors = []
  const lines = output.split("\n").filter((line) => line.trim())

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    const errorMatch = line.match(
      /^(.+\.tsx?)\((\d+),(\d+)\):\s+(error|warning)\s+TS(\d+):\s+(.+)$/,
    )

    if (errorMatch) {
      const [, file, lineNum, colNum, level, code, message] = errorMatch

      // Buscar patrón "Cannot find module" que indica archivo faltante
      if (message.includes("Cannot find module")) {
        const moduleMatch = message.match(/Cannot find module ['"]([^'"]+)['"]/)
        if (moduleMatch) {
          const missingModule = moduleMatch[1]
          errors.push({
            type: "missing_module",
            file: file,
            line: parseInt(lineNum),
            module: missingModule,
            fullPath: resolveModulePath(file, missingModule),
          })
        }
      }
    }
  }

  return errors
}

function resolveModulePath(sourceFile, modulePath) {
  const sourceDir = path.dirname(sourceFile)
  let fullPath = modulePath

  // Manejar imports relativos
  if (modulePath.startsWith(".")) {
    fullPath = path.resolve(sourceDir, modulePath)

    // Agregar extensión si no está presente
    if (
      !fullPath.includes(".ts") &&
      !fullPath.includes(".tsx") &&
      !fullPath.includes(".js") &&
      !fullPath.includes(".jsx")
    ) {
      // Intentar con .ts primero
      if (fs.existsSync(`${fullPath}.ts`)) {
        fullPath += ".ts"
      } else if (fs.existsSync(`${fullPath}.tsx`)) {
        fullPath += ".tsx"
      }
    }
  } else {
    // Para módulos de node_modules, dejar como está
    return modulePath
  }

  return fullPath.replace(process.cwd() + "/", "")
}

function categorizeErrors(errors) {
  const categories = {
    data_files: [],
    services: [],
    stores: [],
    hooks: [],
    components: [],
    other: [],
  }

  errors.forEach((error) => {
    if (error.type === "missing_module") {
      const module = error.module

      if (module.includes("/data/") || module.includes("../data/")) {
        categories.data_files.push(error)
      } else if (
        module.includes("services/") ||
        module.includes("../services/")
      ) {
        categories.services.push(error)
      } else if (module.includes("store/") || module.includes("../store/")) {
        categories.stores.push(error)
      } else if (module.includes("hooks/") || module.includes("../hooks/")) {
        categories.hooks.push(error)
      } else if (
        module.includes("components/") ||
        module.includes("../components/")
      ) {
        categories.components.push(error)
      } else {
        categories.other.push(error)
      }
    }
  })

  return categories
}

function generateReport(categories) {
  console.log("📊 REPORTE DE ARCHIVOS FALTANTES")
  console.log("================================\n")

  Object.entries(categories).forEach(([category, errors]) => {
    if (errors.length > 0) {
      const title = category.replace("_", " ").toUpperCase()
      console.log(`🚨 ${title}: ${errors.length} archivos faltantes`)

      errors.slice(0, 10).forEach((error) => {
        const file = error.file.split("/").pop()
        const module = error.fullPath.split("/").pop()
        console.log(`   └─ ${file} → ${module}`)
      })

      if (errors.length > 10) {
        console.log(`   └─ ... y ${errors.length - 10} más`)
      }
      console.log("")
    }
  })

  const totalMissing = Object.values(categories).reduce(
    (sum, errors) => sum + errors.length,
    0,
  )
  console.log(`📈 TOTAL: ${totalMissing} archivos faltantes detectados`)
  console.log("\n✅ Diagnóstico completado!")
}

// Ejecutar diagnóstico
console.log("Ejecutando verificación TypeScript...")
const tsOutput = runTypeCheck()

console.log("Analizando errores...")
const errors = parseTypeScriptErrors(tsOutput)

console.log(`Encontrados ${errors.length} errores de módulos faltantes\n`)

const categories = categorizeErrors(errors)
generateReport(categories)

// Guardar reporte detallado
if (errors.length > 0) {
  const reportPath = "missing-files-report.json"
  fs.writeFileSync(
    reportPath,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        totalErrors: errors.length,
        categories,
        detailedErrors: errors,
      },
      null,
      2,
    ),
  )

  console.log(`📄 Reporte detallado guardado en: ${reportPath}`)
}

process.exit(errors.length > 0 ? 1 : 0)
