import { useState, useCallback } from 'react';

type ApiFunction<T, P extends any[]> = (...args: P) => Promise<{ data: T | null, error: string | null }>;

export function useApiCall<T, P extends any[]>(apiFn: ApiFunction<T, P>) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async (...args: P) => {
    setIsLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await apiFn(...args);
      if (result.data) {
        setData(result.data);
      } else {
        setError(result.error || 'An unknown error occurred.');
      }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
      console.error(`API call failed: ${errorMessage}`, e);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [apiFn]);

  const reset = useCallback(() => {
    setData(null);
    setIsLoading(false);
    setError(null);
  }, []);

  return { data, isLoading, error, execute, reset };
}
