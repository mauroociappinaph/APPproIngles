import { useState, useCallback } from "react"
import { useAppStore } from "../store/appStore"

export const useSidebarState = () => {
  const { activeView } = useAppStore()
  const [isOpen, setIsOpen] = useState(false)

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev)
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
  }, [])

  const shouldShow = activeView === "learn"

  return { isOpen, toggle, close, shouldShow }
}
