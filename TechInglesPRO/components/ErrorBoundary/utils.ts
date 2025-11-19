import { ErrorInfo } from "react"

/**
 * Funcion para loguear errores al servicio externo (Sentry, LogRocket, etc.)
 */
export const logErrorToService = (error: Error, errorInfo: ErrorInfo) => {
  if (
    typeof window !== "undefined" &&
    window.location.hostname !== "localhost"
  ) {
    // Aquí integrar con servicio real:
    // Sentry.captureException(error, { contexts: { react: errorInfo } })
    // LogRocket.captureException(error)
    console.log("[PROD] Would send to error tracking service:", error)
  }
}
