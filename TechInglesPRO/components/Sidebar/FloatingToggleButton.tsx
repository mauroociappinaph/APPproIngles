import React from "react"
import { motion } from "framer-motion"
import { useSidebar } from "../../contexts/SidebarContext"

interface FloatingToggleButtonProps {
  onToggle?: () => void
  className?: string
}

export const FloatingToggleButton: React.FC<FloatingToggleButtonProps> = ({
  onToggle,
  className = "",
}) => {
  const { isCollapsed, toggle } = useSidebar()

  const handleToggle = () => {
    onToggle ? onToggle() : toggle()
  }

  if (!isCollapsed) return null

  return (
    <motion.button
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -20, opacity: 0 }}
      className={`fixed top-4 left-4 z-30 bg-blue-500 hover:bg-blue-600
                 text-white rounded-full p-3 shadow-lg transition-all
                 duration-200 hover:shadow-blue-500/25 ${className}`}
      onClick={handleToggle}
      aria-label="Expand sidebar"
      title="Expand sidebar"
    >
      <motion.div
        initial={false}
        animate={{ rotate: 0 }}
        transition={{ duration: 0.2 }}
      >
        ▶
      </motion.div>
    </motion.button>
  )
}

export default FloatingToggleButton
