import React, { createContext, useContext, useEffect, useState } from "react"

type SidebarState = "expanded" | "collapsed" | "hidden"

interface SidebarContextValue {
  state: SidebarState
  setState: (state: SidebarState) => void
  toggle: () => void
  isExpanded: boolean
  isCollapsed: boolean
  isHidden: boolean
}

const SidebarContext = createContext<SidebarContextValue | null>(null)

const STORAGE_KEY = "sidebar-state"

export const SidebarProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<SidebarState>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY)
      return (saved as SidebarState) || "expanded"
    }
    return "expanded"
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, state)
  }, [state])

  const toggle = React.useCallback(() => {
    setState((prev) => {
      switch (prev) {
        case "expanded":
          return "collapsed"
        case "collapsed":
          return "expanded"
        case "hidden":
          return "expanded"
        default:
          return "expanded"
      }
    })
  }, [])

  const value: SidebarContextValue = {
    state,
    setState,
    toggle,
    isExpanded: state === "expanded",
    isCollapsed: state === "collapsed",
    isHidden: state === "hidden",
  }

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  )
}

export const useSidebar = () => {
  const context = useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within SidebarProvider")
  }
  return context
}
