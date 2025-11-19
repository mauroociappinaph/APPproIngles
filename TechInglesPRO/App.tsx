import React, { useCallback } from "react"
import AppLayout from "./components/AppLayout"
import ViewRouter from "./components/ViewRouter"
import ErrorBoundary from "./components/ErrorBoundary"
import { useInitialLessonLoader } from "./hooks"

/**
 * Componente raíz de la aplicación
 * Responsabilidades:
 * - Cargar lección inicial (via hook)
 * - Renderizar layout y router
 */
const App: React.FC = () => {
  // Cargar lección inicial al montar
  useInitialLessonLoader()

  // ✅ Logging de errores con Sentry/LogRocket
  const handleError = useCallback(
    (error: Error, errorInfo: React.ErrorInfo) => {
      // Integrar con servicios reales de logging:
      // Sentry.captureException(error, { contexts: { react: errorInfo } })
      // LogRocket.captureException(error)
      console.error("[APP ERROR]", { error, errorInfo })
    },
    [],
  )

  return (
    <ErrorBoundary
      resetKeys={[Date.now()]} // ✅ Reset cuando cambian valores críticos
      onError={handleError} // ✅ Logging personalizado
    >
      <AppLayout>
        <ViewRouter />
      </AppLayout>
    </ErrorBoundary>
  )
}

export default App
