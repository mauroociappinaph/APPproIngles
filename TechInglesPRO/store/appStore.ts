import { create } from 'zustand';

type View = 'learn' | 'practice' | 'progress';

interface AppState {
  activeView: View;
  isFocusModeActive: boolean;
  setView: (view: View) => void;
  toggleFocusMode: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeView: 'learn',
  isFocusModeActive: false,
  setView: (view) => set({ activeView: view, isFocusModeActive: false }), // Deactivate focus mode on view change
  toggleFocusMode: () => set((state) => ({ isFocusModeActive: !state.isFocusModeActive })),
}));