import React from "react"
import AppLayout from "./components/AppLayout"
import ViewRouter from "./components/ViewRouter"
import { useInitialLessonLoader } from "./hooks/useInitialLessonLoader"

/**
 * Componente raíz de la aplicación
 * Responsabilidades:
 * - Cargar lección inicial (via hook)
 * - Renderizar layout y router
 */
const App: React.FC = () => {
  // Cargar lección inicial al montar
  useInitialLessonLoader()

  return (
    <AppLayout>
      <ViewRouter />
    </AppLayout>
  )
}

export default App
