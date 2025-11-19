import React, { useCallback } from "react"

export const useKeyboardNavigation = () => {
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLElement>) => {
    const { key } = e
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(key)) return

    const container = e.currentTarget
    const focusableElements = Array.from(
      container.querySelectorAll("input, button"),
    ) as HTMLElement[]

    if (focusableElements.length === 0) return

    const currentIndex = focusableElements.findIndex(
      (el) => el === document.activeElement,
    )

    e.preventDefault()

    let nextIndex = -1

    switch (key) {
      case "ArrowDown":
        nextIndex =
          currentIndex >= 0 ? (currentIndex + 1) % focusableElements.length : 0
        break
      case "ArrowUp":
        nextIndex =
          currentIndex > 0 ? currentIndex - 1 : focusableElements.length - 1
        break
      case "Home":
        nextIndex = 0
        break
      case "End":
        nextIndex = focusableElements.length - 1
        break
    }

    if (nextIndex !== -1) {
      const elementToFocus = focusableElements[nextIndex]
      elementToFocus.focus()
      elementToFocus.scrollIntoView({ block: "nearest" })
    }
  }, [])

  return { handleKeyDown }
}
