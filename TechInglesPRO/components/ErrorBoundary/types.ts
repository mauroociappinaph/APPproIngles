import { ErrorInfo, ReactNode } from "react"

export interface Props {
  children: ReactNode
  fallback?: ReactNode
  onError?: (_error: Error, _errorInfo: ErrorInfo) => void
  resetKeys?: Array<string | number> // ✅ Para forzar reset cuando cambian
}

export interface State {
  hasError: boolean
  error?: Error
  errorInfo?: ErrorInfo
}

export interface ErrorFallbackProps {
  error?: Error
  errorInfo?: ErrorInfo | undefined
  onReset?: () => void
}
