import { Content } from "@google/genai"

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Gemini AI Service - Stub Implementation
 * Funciones básicas para chatbot y funcionalidades de IA
 */

// TODO: Replace with actual Gemini AI implementation
export async function getChatbotResponse(
  history: Content[],
  _context?: Record<string, unknown>, // TODO: Use context for better responses
): Promise<{ data: string | null; error: string | null }> {
  // Explicitly ignore unused parameter to suppress ESLint warning
  void _context

  try {
    // Simulate API delay
    await new Promise((resolve) => globalThis.setTimeout(resolve, 500))

    // Generate contextual response based on conversation
    const lastUserMessage =
      history.filter((h) => h.role === "user").pop()?.parts?.[0]?.text || ""

    // Simple response logic - replace with actual AI logic
    let response =
      "I'm the AI assistant. How can I help you with your English learning journey?"

    if (lastUserMessage.toLowerCase().includes("help")) {
      response =
        "I can help you with:\n• Explaining grammar concepts\n• Vocabulary practice\n• Pronunciation guidance\n• Answering questions about the lessons"
    } else if (lastUserMessage.toLowerCase().includes("lesson")) {
      response =
        "I can provide additional context and answer questions about any lesson. Just let me know what you'd like to explore!"
    }

    return { data: response, error: null }
  } catch {
    return {
      data: null,
      error: "Sorry, I encountered an issue. Please try again.",
    }
  }
}

export async function getGeminiFeedback(
  _userText: string,
  _scenario: string,
): Promise<{ data: string | null; error: string | null }> {
  // Explicitly ignore unused parameters to suppress ESLint warnings
  void _userText
  void _scenario

  try {
    await new Promise((resolve) => globalThis.setTimeout(resolve, 1000))
    return {
      data: "Great job! Your writing shows good understanding. Consider using more varied sentence structures and some idioms to make it more natural.",
      error: null,
    }
  } catch {
    return { data: null, error: "Failed to get feedback" }
  }
}

export async function askComplexQuestion(
  _question: string,
  _context: string,
): Promise<{ data: string | null; error: string | null }> {
  // Explicitly ignore unused parameters to suppress ESLint warnings
  void _question
  void _context

  try {
    await new Promise((resolve) => globalThis.setTimeout(resolve, 1200))
    return {
      data: "That's a great question! Here's a detailed explanation that breaks down the concept with examples and context from your lesson.",
      error: null,
    }
  } catch {
    return { data: null, error: "Failed to answer question" }
  }
}

export async function getUpToDateExample(_keyword: string): Promise<{
  data: {
    text: string
    sources: { title: string; uri: string }[]
  } | null
  error: string | null
}> {
  // Explicitly ignore unused parameter to suppress ESLint warning
  void _keyword

  try {
    await new Promise((resolve) => globalThis.setTimeout(resolve, 800))
    return {
      data: {
        text: "According to recent industry reports (2024), companies are increasingly adopting agile methodologies.",
        sources: [
          {
            title: "State of Agile Report 2024",
            uri: "https://stateofagile.example.com",
          },
        ],
      },
      error: null,
    }
  } catch {
    return { data: null, error: "Failed to fetch examples" }
  }
}

export async function generateDialogue(
  _topic: string,
  _lessonContext: string,
  _keyVocabulary: string[],
): Promise<{
  data: { speaker: string; line: string }[] | null
  error: string | null
}> {
  // Explicitly ignore unused parameters to suppress ESLint warnings
  void _topic
  void _lessonContext
  void _keyVocabulary

  try {
    await new Promise((resolve) => globalThis.setTimeout(resolve, 1500))
    return {
      data: [
        { speaker: "Person A", line: "Hello! How are you today?" },
        { speaker: "Person B", line: "I'm doing well, thank you for asking." },
        {
          speaker: "Person A",
          line: "That's great to hear. What are you working on?",
        },
      ],
      error: null,
    }
  } catch {
    return { data: null, error: "Failed to generate dialogue" }
  }
}

// TODO: Implement actual feedback system
export async function getRolePlayFeedback(
  _conversation: any[],
  _scenario: string,
): Promise<{ data: string | null; error: string | null }> {
  // Explicitly ignore unused parameters to suppress ESLint warnings
  void _conversation
  void _scenario

  try {
    // Simulate API delay
    await new Promise((resolve) => globalThis.setTimeout(resolve, 800))

    return {
      data: "Great job on the role play! Here are some improvement suggestions:\n\n• Try using more natural expressions\n• Focus on intonation patterns\n• Practice using follow-up questions",
      error: null,
    }
  } catch {
    return {
      data: null,
      error: "Unable to generate feedback at this time.",
    }
  }
}

export async function getSuggestionsForElement(
  _selector: string,
  _htmlContent: string,
): Promise<{
  data: {
    relatedFeatures: string[]
    behaviorInteractivity: string[]
    uiStructural: string[]
  } | null
  error: string | null
}> {
  // Explicitly ignore unused parameters to suppress ESLint warnings
  void _selector
  void _htmlContent

  try {
    // Simulate API delay
    await new Promise((resolve) => globalThis.setTimeout(resolve, 1000))

    // Stub AI analysis based on HTML content
    const suggestions = {
      relatedFeatures: [
        "Consider adding hover effects for better user interaction",
        "Add accessibility attributes like aria-labels",
        "Implement loading states for dynamic content",
      ],
      behaviorInteractivity: [
        "Add click handlers for interactive elements",
        "Consider implementing keyboard navigation",
        "Add transition animations for smooth UX",
      ],
      uiStructural: [
        "Improve semantic HTML structure",
        "Consider responsive design improvements",
        "Add proper spacing and visual hierarchy",
      ],
    }

    return { data: suggestions, error: null }
  } catch {
    return {
      data: null,
      error: "Unable to generate AI suggestions at this time.",
    }
  }
}

export async function generateVocabularyQuiz(
  _vocabulary: import("../types").DetailItem[],
  _lessonContext: string,
): Promise<{
  data: import("../types").VocabularyQuizItem[] | null
  error: string | null
}> {
  // Explicitly ignore unused parameters to suppress ESLint warnings
  void _vocabulary
  void _lessonContext

  try {
    // Simulate API delay
    await new Promise((resolve) => globalThis.setTimeout(resolve, 1500))

    // Stub quiz generation response
    const quiz = [
      {
        sentence: "The team needs to _____ the code before deploying.",
        options: ["review", "complete", "check", "test"],
        answer: "review",
      },
      {
        sentence: "Please _____ the documentation before starting.",
        options: ["read", "write", "update", "view"],
        answer: "read",
      },
      {
        sentence: "They will _____ the feature next sprint.",
        options: ["implement", "remove", "modify", "check"],
        answer: "implement",
      },
    ]

    return { data: quiz, error: null }
  } catch {
    return {
      data: null,
      error: "Unable to generate vocabulary quiz at this time.",
    }
  }
}

// TODO: Add more AI functions as needed
// export async function analyzePronunciation() { ... }
// export async function generateExercises() { ... }
