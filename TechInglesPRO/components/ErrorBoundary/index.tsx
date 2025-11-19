import React, { Component, ErrorInfo } from "react"
import { Props, State } from "./types"

import ErrorFallback from "./ErrorFallback"
import { logErrorToService } from "./utils"

// Export additional utilities
export { useErrorBoundaryReset } from "./useErrorBoundaryReset"

/**
 * Error Boundary que captura errores de renderizado y proporciona fallback UI
 * con información detallada para debugging y recuperación
 *
 * @example
 * <ErrorBoundary
 *   resetKeys={[userId]} // Reset cuando cambia el usuario
 *   onError={(error) => logToSentry(error)}
 * >
 *   <App />
 * </ErrorBoundary>
 */
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("[ERROR BOUNDARY] Caught error:", {
      error: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
    })

    this.setState({ errorInfo })

    // Llamar al callback opcional
    this.props.onError?.(error, errorInfo)

    // ✅ Logging real (integrar con servicio real)
    logErrorToService(error, errorInfo)
  }

  // ✅ Reset cuando cambian las resetKeys
  componentDidUpdate(prevProps: Props) {
    if (this.state.hasError && prevProps.resetKeys !== this.props.resetKeys) {
      this.handleReset()
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined })
  }

  render() {
    if (this.state.hasError) {
      // Usar fallback personalizado si se proporcionó
      if (this.props.fallback) {
        return this.props.fallback
      }

      // Fallback por defecto con información de debugging
      return (
        <ErrorFallback
          error={this.state.error}
          errorInfo={this.state.errorInfo}
          onReset={this.handleReset}
        />
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
