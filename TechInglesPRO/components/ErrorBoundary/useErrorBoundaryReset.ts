import { useCallback, useState } from "react"

/**
 * Hook auxiliar para resetear error boundary desde componentes hijos
 */
export const useErrorBoundaryReset = () => {
  const [resetKey, setResetKey] = useState(0)

  const reset = useCallback(() => {
    setResetKey((prev) => prev + 1)
  }, [])

  return { resetKey, reset }
}
