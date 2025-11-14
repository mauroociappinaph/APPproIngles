import { useState, useCallback } from "react"

/**
 * Generic API call hook with loading state management
 * This is a stub implementation - replace with actual API logic
 */

/**
 * Type-safe API function signature
 */
type ApiFunction<T, P extends unknown[]> = (...args: P) => Promise<{
  data: T | null
  error: string | null
}>

/**
 * Hook return type
 */
interface UseApiCallReturn<T, P extends unknown[]> {
  data: T | null
  isLoading: boolean
  error: string | null
  execute: (...args: P) => Promise<void>
  reset: () => void
}

/**
 * Generic API call hook
 * Provides loading states, error handling, and data management
 */
export function useApiCall<T, P extends unknown[]>(
  apiFn: ApiFunction<T, P>,
): UseApiCallReturn<T, P> {
  const [data, setData] = useState<T | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const execute = useCallback(
    async (...args: P) => {
      setIsLoading(true)
      setError(null)
      setData(null)

      try {
        const result = await apiFn(...args)

        if (result.data !== null) {
          setData(result.data)
        } else if (result.error) {
          setError(result.error)
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "An unexpected error occurred"
        setError(errorMessage)
      } finally {
        setIsLoading(false)
      }
    },
    [apiFn],
  )

  const reset = useCallback(() => {
    setData(null)
    setIsLoading(false)
    setError(null)
  }, [])

  return { data, isLoading, error, execute, reset }
}

/**
 * Example usage:
 *
 * const apiFunction = async (userId: string) => {
 *   // API call here
 *   return { data: userData, error: null }
 * }
 *
 * const { data, isLoading, error, execute, reset } = useApiCall(apiFunction)
 *
 * // Execute the API call
 * await execute("user123")
 */
