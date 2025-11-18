import { useState, useEffect, useCallback } from "react"

/**
 * Custom hook for localStorage with TypeScript support
 * More efficient than zustand/persist middleware - total control over serialization
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options: {
    // eslint-disable-next-line no-unused-vars
    serialize?: (value: T) => string
    // eslint-disable-next-line no-unused-vars
    deserialize?: (_str: string) => T
    enableLogging?: boolean
  } = {},
  // eslint-disable-next-line no-unused-vars
): [T, (_value: T) => void, () => void] {
  // State to store our value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      if (item) {
        return options.deserialize
          ? options.deserialize(item)
          : JSON.parse(item)
      }
    } catch (_error) {
      if (options.enableLogging) {
        console.warn(`Error reading localStorage key "${key}":`, _error)
      }
    }
    return initialValue
  })

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = useCallback(
    (value: T) => {
      try {
        // Save state
        setStoredValue(value)

        // Save to local storage
        const serializedValue = options.serialize
          ? options.serialize(value)
          : JSON.stringify(value)

        window.localStorage.setItem(key, serializedValue)

        if (options.enableLogging) {
          console.log(`Successfully set localStorage key "${key}"`)
        }
      } catch (_error) {
        if (options.enableLogging) {
          console.warn(`Error setting localStorage key "${key}":`, _error)
        }
      }
    },
    [key, options],
  )

  // Function to remove the item from localStorage and reset to initial value
  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
      setStoredValue(initialValue)
      if (options.enableLogging) {
        console.log(`Successfully removed localStorage key "${key}"`)
      }
    } catch (_error) {
      if (options.enableLogging) {
        console.warn(`Error removing localStorage key "${key}":`, _error)
      }
    }
  }, [key, initialValue, options])

  // Listen for changes in other tabs/windows
  useEffect(() => {
    const handleStorageChange = (
      e: Event & { key: string | null; newValue: string | null },
    ) => {
      if (e.key === key && e.newValue !== null) {
        try {
          const newValue = options.deserialize
            ? options.deserialize(e.newValue)
            : JSON.parse(e.newValue)
          setStoredValue(newValue)
          if (options.enableLogging) {
            console.log(
              `Successfully synced localStorage key "${key}" from another tab`,
            )
          }
        } catch (_error) {
          if (options.enableLogging) {
            console.warn(
              `Error syncing localStorage key "${key}" from another tab:`,
              _error,
            )
          }
        }
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [key, options])

  return [storedValue, setValue, removeValue]
}
