import { create } from "zustand"

/**
 * Available application views
 */
export type AppView = "learn" | "practice" | "progress"

/**
 * App store state and actions
 */
interface AppState {
  activeView: AppView
  isFocusModeActive: boolean

  // Actions
  setView: (view: AppView) => void
  toggleFocusMode: () => void
}

/**
 * App store using Zustand
 * Manages global application state like active view and focus mode
 */
export const useAppStore = create<AppState>((set) => ({
  activeView: "learn", // Default to learn view
  isFocusModeActive: false,

  setView: (view: AppView) => set({ activeView: view }),

  toggleFocusMode: () =>
    set((state) => ({ isFocusModeActive: !state.isFocusModeActive })),
}))
