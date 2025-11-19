import React from "react"
import Sidebar from "../Sidebar"
import Chatbot from "../Chatbot"
import TopNav from "../TopNav"
import FocusMode from "../FocusMode"
import { useAppStore } from "../../store/appStore"
import { useClipboardSupport } from "../../hooks/useClipboardSupport"
import { SidebarProvider } from "../../contexts/SidebarContext"

interface AppLayoutProps {
  children: React.ReactNode
}

/**
 * Layout principal de la aplicación
 * Estructura: TopNav + Sidebar + Main Content + Chatbot + FocusMode
 */
const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const isFocusModeActive = useAppStore((state) => state.isFocusModeActive)

  // Enable clipboard support across all browsers
  useClipboardSupport()

  return (
    <div className="flex flex-col h-screen bg-gray-950/50 text-gray-100 font-sans">
      <TopNav />

      <SidebarProvider>
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />

          <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
            {children}
          </main>
        </div>
      </SidebarProvider>

      <Chatbot />

      {isFocusModeActive && <FocusMode />}
    </div>
  )
}

export default AppLayout
