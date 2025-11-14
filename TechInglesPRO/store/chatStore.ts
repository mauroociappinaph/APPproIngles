import { create } from "zustand"

/**
 * Message type for chat conversations
 */
export interface Message {
  sender: "user" | "ai"
  text: string
  timestamp?: Date
}

/**
 * Chat store state and actions
 */
interface ChatState {
  isOpen: boolean
  messages: Message[]
  isLoading: boolean
  currentContext: any

  // Actions
  toggleChat: () => void
  addMessage: (message: Message) => void
  setLoading: (loading: boolean) => void
  setContext: (context: any) => void
  clearMessages: () => void
}

/**
 * Chat store using Zustand
 * Manages chat UI state and conversation history
 */
export const useChatStore = create<ChatState>((set, get) => ({
  isOpen: false,
  messages: [
    {
      sender: "ai",
      text: "Hello! I'm your AI English learning assistant. I can help you with grammar, vocabulary, pronunciation, and answer questions about your lessons. How can I assist you today?",
      timestamp: new Date(),
    },
  ],
  isLoading: false,
  currentContext: null,

  toggleChat: () => set((state) => ({ isOpen: !state.isOpen })),

  addMessage: (message: Message) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...message,
          timestamp: message.timestamp || new Date(),
        },
      ],
    })),

  setLoading: (loading: boolean) => set({ isLoading: loading }),

  setContext: (context: any) => set({ currentContext: context }),

  clearMessages: () =>
    set({
      messages: [
        {
          sender: "ai",
          text: "Hello! I'm your AI English learning assistant. How can I help you today?",
          timestamp: new Date(),
        },
      ],
      currentContext: null,
    }),
}))
