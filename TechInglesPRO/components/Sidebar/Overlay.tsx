import React from "react"

interface OverlayProps {
  isVisible: boolean
  onClick: () => void
}

const Overlay: React.FC<OverlayProps> = ({ isVisible, onClick }) => {
  if (!isVisible) return null

  return (
    <div
      className="fixed inset-0 bg-black/60 z-10 md:hidden"
      onClick={onClick}
      aria-hidden="true"
    />
  )
}

export default Overlay
