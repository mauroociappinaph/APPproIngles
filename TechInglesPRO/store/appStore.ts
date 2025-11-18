import { create } from "zustand"

/**
 * Available application views
 */
export type AppView = "learn" | "practice" | "progress"

/**
 * App store state and actions with proper TypeScript typing
 */
interface AppState {
  // State
  activeView: AppView
  isFocusModeActive: boolean

  // Actions
  setView: (view: AppView) => void
  toggleFocusMode: () => void
}

/**
 * App store using Zustand with proper TypeScript support
 * Manages global application state like active view and focus mode
 */
export const useAppStore = create<AppState>((set) => ({
  activeView: "learn", // Default to learn view
  isFocusModeActive: false,

  setView: (_view: AppView) => set({ activeView: _view }),

  toggleFocusMode: () =>
    set((state) => ({ isFocusModeActive: !state.isFocusModeActive })),
}))
