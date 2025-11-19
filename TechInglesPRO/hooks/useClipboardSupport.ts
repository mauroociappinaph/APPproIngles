import { useEffect } from "react"

/**
 * Hook to ensure clipboard operations work across all browsers
 * Especially useful for Safari and other restrictive browsers
 */
export const useClipboardSupport = () => {
  useEffect(() => {
    // Force enable text selection and clipboard operations
    const enableClipboardSupport = () => {
      // Ensure body allows text selection
      document.body.style.userSelect = "text"
      document.body.style.webkitUserSelect = "text"

      // Handle copy events to ensure they work
      const handleCopy = () => {
        // Allow the default copy behavior
        setTimeout(() => {
          // Some browsers need additional coaxing
          const selection = window.getSelection()
          if (selection && selection.rangeCount > 0) {
            const selectedText = selection.toString()
            if (selectedText) {
              // Safari sometimes needs explicit clipboard permission request
              navigator.clipboard?.writeText(selectedText).catch(() => {
                // Fallback: trigger native copy if clipboard API fails
                const textArea = document.createElement("textarea")
                textArea.value = selectedText
                textArea.style.position = "fixed"
                textArea.style.left = "-9999px"
                document.body.appendChild(textArea)
                textArea.focus()
                textArea.select()
                document.execCommand("copy")
                document.body.removeChild(textArea)
              })
            }
          }
        }, 10)
      }

      // Handle paste events to ensure they work
      const handlePaste = (e: Event) => {
        // For editable elements, allow normal paste behavior
        const target = e.target as HTMLElement
        if (
          target &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.contentEditable === "true")
        ) {
          return // Let the default paste behavior work
        }
      }

      document.addEventListener("copy", handleCopy)
      document.addEventListener("paste", handlePaste)

      return () => {
        document.removeEventListener("copy", handleCopy)
        document.removeEventListener("paste", handlePaste)
      }
    }

    // Safari and iOS specific handling
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)

    if (isSafari || isIOS) {
      // Add additional event listeners for mobile Safari
      document.addEventListener(
        "touchstart",
        (_e) => {
          const target = _e.target as HTMLElement
          if (target && target.textContent && target.textContent.length > 0) {
            target.style.userSelect = "text"
            target.style.webkitUserSelect = "text"
          }
        },
        { passive: true },
      )
    }

    return enableClipboardSupport()
  }, [])

  // Provide utility functions for clipboard operations
  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch (_err) {
      // Fallback for older browsers
      try {
        const textArea = document.createElement("textarea")
        textArea.value = text
        textArea.style.position = "fixed"
        textArea.style.left = "-9999px"
        document.body.appendChild(textArea)
        textArea.focus()
        textArea.select()
        document.execCommand("copy")
        document.body.removeChild(textArea)
        return true
      } catch {
        console.warn("Clipboard operations not supported in this browser")
        return false
      }
    }
  }

  return { copyToClipboard }
}

export default useClipboardSupport
