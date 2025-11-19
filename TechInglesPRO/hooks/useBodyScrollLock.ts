import { useEffect } from "react"

export const useBodyScrollLock = (isLocked: boolean) => {
  useEffect(() => {
    if (isLocked && window.innerWidth < 768) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isLocked])
}
