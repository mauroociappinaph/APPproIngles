import React from "react"
import { ErrorFallbackProps } from "./types"

/**
 * Componente de fallback por defecto para errores
 */
const ErrorFallback: React.FC<ErrorFallbackProps> = ({
  error,
  errorInfo,
  onReset,
}) => {
  const [showDetails, setShowDetails] = React.useState(false)
  const isDevelopment =
    typeof window !== "undefined" && window.location.hostname === "localhost" // ✅ Detectar entorno por hostname

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 flex items-center justify-center p-4"
      role="alert" // ✅ Accesibilidad
      aria-live="assertive"
    >
      <div className="max-w-2xl w-full bg-white dark:bg-red-900 rounded-xl shadow-2xl p-8">
        <div className="text-center mb-6">
          <div
            className="w-16 h-16 mx-auto mb-4 bg-red-100 dark:bg-red-800 rounded-full flex items-center justify-center"
            aria-hidden="true"
          >
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-red-900 dark:text-red-100 mb-2">
            {isDevelopment ? "Development Error" : "Oops! Something went wrong"}
          </h1>
          <p className="text-red-700 dark:text-red-300">
            {isDevelopment
              ? "Check the error details below to debug the issue."
              : "We encountered an unexpected error. This has been reported and we're working on it."}
          </p>
        </div>

        <div className="flex justify-center gap-3 mb-6">
          <button
            onClick={onReset}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            aria-label="Try to recover from error"
          >
            Try Again
          </button>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white font-semibold rounded-lg transition-colors focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            aria-label="Reload the entire page"
          >
            Reload Page
          </button>
          {isDevelopment && (
            <button
              onClick={() => window.history.back()}
              className="px-6 py-2 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold rounded-lg transition-colors focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2"
              aria-label="Go back to previous page"
            >
              Go Back
            </button>
          )}
        </div>

        {/* ✅ Error details solo en desarrollo */}
        {isDevelopment && (
          <div className="border-t border-red-200 dark:border-red-700 pt-6">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="mb-4 px-4 py-2 bg-red-200 hover:bg-red-300 dark:bg-red-800 dark:hover:bg-red-700 text-red-800 dark:text-red-200 font-mono text-sm rounded transition-colors"
              aria-expanded={showDetails}
              aria-controls="error-details"
            >
              {showDetails ? "Hide" : "Show"} Error Details
            </button>

            {showDetails && (
              <div
                id="error-details"
                className="bg-red-50 dark:bg-red-950 p-4 rounded-lg space-y-4"
              >
                {/* Error Name & Message */}
                <div>
                  <h3 className="font-mono font-semibold text-red-900 dark:text-red-100 mb-1 text-sm">
                    {error?.name || "Unknown Error"}
                  </h3>
                  <p className="font-mono text-red-800 dark:text-red-200 text-sm">
                    {error?.message || "No error message available"}
                  </p>
                </div>

                {/* Stack Trace */}
                {error?.stack && (
                  <div>
                    <h4 className="font-mono font-semibold text-red-900 dark:text-red-100 mb-2 text-xs">
                      Stack Trace:
                    </h4>
                    <pre className="text-xs text-red-700 dark:text-red-300 overflow-auto max-h-60 bg-white dark:bg-red-900 p-3 rounded border border-red-200 dark:border-red-800">
                      {error.stack}
                    </pre>
                  </div>
                )}

                {/* Component Stack */}
                {errorInfo?.componentStack && (
                  <div>
                    <h4 className="font-mono font-semibold text-red-900 dark:text-red-100 mb-2 text-xs">
                      Component Stack:
                    </h4>
                    <pre className="text-xs text-red-700 dark:text-red-300 overflow-auto max-h-40 bg-white dark:bg-red-900 p-3 rounded border border-red-200 dark:border-red-800">
                      {errorInfo.componentStack}
                    </pre>
                  </div>
                )}

                {/* Copy to clipboard */}
                <button
                  onClick={() => {
                    const errorText = `
Error: ${error?.name}
Message: ${error?.message}
Stack: ${error?.stack}
Component Stack: ${errorInfo?.componentStack}
                    `.trim()
                    navigator.clipboard.writeText(errorText)
                    window.alert("Error details copied to clipboard!")
                  }}
                  className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors"
                >
                  📋 Copy Error Details
                </button>
              </div>
            )}
          </div>
        )}

        {/* ✅ Support info en producción */}
        {!isDevelopment && (
          <div className="text-center text-sm text-red-600 dark:text-red-400 mt-4">
            <p>
              Need help?{" "}
              <a
                href="mailto:support@techenglishpro.com"
                className="underline hover:text-red-800 dark:hover:text-red-200"
              >
                Contact Support
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ErrorFallback
