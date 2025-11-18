import { Lesson } from "../../../types"

export const lesson04: Lesson = {
  title: "Current Actions",
  grammar: {
    title: "Present Continuous: Describing Activities",
    explanation:
      "The present continuous (am/is/are + verb-ing) describes actions happening right now or around this time. Very common in tech work for describing current tasks.",
    usage:
      "In daily stand-ups, code reviews, and team communications, use present continuous to talk about what you're working on now.",
    rules: [
      { from: "I", to: "am + verb-ing" },
      { from: "He/She/It", to: "is + verb-ing" },
      { from: "We/You/They", to: "are + verb-ing" },
    ],
    examples: [
      "I **am working** on the login bug.",
      "She **is testing** the new API.",
      "We **are developing** the mobile app.",
    ],
    commonMistakes: [
      {
        incorrect: "I work on the bug now.",
        correct: "I am working on the bug right now.",
        explanation: "Present continuous emphasizes the current moment.",
      },
      {
        incorrect: "I am debug the code.",
        correct: "I am debugging the code.",
        explanation: "Use verb-ing form (debugging, not debug).",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "We ___ (develop) the new feature.",
      options: ["are developing", "is developing", "am developing"],
      answer: "are developing",
    },
  },
  vocabulary: [
    {
      item: "currently",
      explanation: "Right now, at the present moment.",
      example: "I am currently debugging the login issue.",
      pronunciation: "/ˈkɜːrəntli/",
    },
    {
      item: "progress",
      explanation: "Forward movement or development toward a destination.",
      example: "The project is making good progress.",
      pronunciation: "/ˈprɑːɡres/",
    },
    {
      item: "debug",
      explanation: "Find and fix errors in code.",
      example: "I am debugging the application.",
      pronunciation: "/ˌdiːˈbʌɡ/",
    },
    {
      item: "develop",
      explanation: "Create or improve software.",
      example: "We are developing a new feature.",
      pronunciation: "/dɪˈvɛləp/",
    },
    {
      item: "implement",
      explanation: "Put a plan or system into operation.",
      example: "The team is implementing the new design.",
      pronunciation: "/ˈɪmplɪment/",
    },
    {
      item: "optimize",
      explanation: "Make something as effective as possible.",
      example: "I am optimizing the database queries.",
      pronunciation: "/ˈɑːptɪmaɪz/",
    },
  ],
  scenario:
    "In a daily stand-up meeting, describe what you're working on right now.",
  speaking:
    "I am currently debugging the login functionality. I am implementing a new search algorithm. The team is developing the mobile interface.",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [
    {
      item: "work on",
      explanation: "To be actively engaged with a task or project.",
      example: "I am working on the new API design.",
    },
    {
      item: "focus on",
      explanation: "To concentrate attention on something.",
      example: "The team is focusing on performance optimization.",
    },
  ],
  compoundWords: [
    {
      item: "real-time",
      explanation: "Happening immediately, without delay.",
      example: "We are implementing real-time notifications.",
    },
  ],
  didYouKnow:
    "The present continuous is particularly useful in tech because software development is dynamic - what you're working on changes frequently. 'I was debugging yesterday, I am implementing today, and I will be testing tomorrow.'",
  readingActivity: {
    title: "Team Status Update",
    text: "Good morning team,\n\nHere's the current status:\n\n- Sarah is working on the user authentication system\n- John is implementing the search functionality\n- The QA team is testing the mobile app\n- I am debugging performance issues\n\nWe are making good progress and should be ready for staging by tomorrow.",
    comprehensionQuestions: [
      {
        question: "What is Sarah working on?",
        answer: "Sarah is working on the user authentication system.",
      },
      {
        question: "What is the author doing?",
        answer: "The author is debugging performance issues.",
      },
    ],
  },
}
