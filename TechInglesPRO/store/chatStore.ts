import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Message {
  sender: 'user' | 'ai';
  text: string;
}

interface ChatState {
  isOpen: boolean;
  isLoading: boolean;
  messages: Message[];
  currentContext: string;
  addMessage: (message: Message) => void;
  setLoading: (isLoading: boolean) => void;
  setContext: (context: string) => void;
  toggleChat: () => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      isOpen: false,
      isLoading: false,
      messages: [
        {
          sender: 'ai',
          text: "¡Hola! Soy tu asistente de IA. ¿Cómo puedo ayudarte a practicar tu inglés técnico hoy?",
        },
      ],
      currentContext: 'General app view.',
      addMessage: (message) =>
        set((state) => ({ messages: [...state.messages, message] })),
      setLoading: (isLoading) => set({ isLoading }),
      setContext: (context) => set({ currentContext: context }),
      toggleChat: () => set((state) => ({ isOpen: !state.isOpen })),
    }),
    {
      name: 'tech-english-pro-chat-storage', // name of the item in the storage (must be unique)
      partialize: (state) => ({ messages: state.messages }),
    }
  )
);