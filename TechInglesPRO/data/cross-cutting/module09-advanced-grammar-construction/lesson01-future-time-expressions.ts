import { Lesson } from "../../../types"

export const lesson01: Lesson = {
  title: "Future Time Expressions in Technical Contexts",
  difficulty: "Intermediate",
  grammar: {
    title: "Future Time Expressions",
    explanation:
      "**Future time expressions** are grammatical structures that describe actions, events, or states that will happen at some point after the present moment. Technical discussion requires precision in timing, so understanding when to use each future form is crucial.\n\n**Key Forms and Uses:**\n- **Will + base verb**: Spontaneous decisions, predictions, promises ('The system will fail if we don't fix this')\n- **Going to + base verb**: Planned actions, evident trends ('We're going to deploy the new version')\n- **Present Continuous**: Fixed future arrangements ('I'm meeting the team tomorrow')\n- **Future Perfect**: Completion before another future time ('The migration will have finished by Friday')\n- **Future Continuous**: Ongoing action at a future time ('We'll be debugging the issue tomorrow')\n- **Future Perfect Continuous**: Duration leading up to a future point ('By next year, we'll have been using this framework for 12 months')",
    usage:
      "In technical English, time expressions help coordinate work, set expectations, and explain cause-and-effect relationships. Choose the right form based on whether you're making predictions, describing plans, or emphasizing completion/timing importance.",
    examples: [
      "**Predictions/Spontaneous decisions**: 'This algorithm will crash with large datasets.' / 'I'll refactor this function right now.'",
      "**Plans/Evident trends**: 'We're going to migrate to microservices next quarter.' / 'AI is going to dominate DevOps.'",
      "**Fixed arrangements**: 'We're presenting to stakeholders tomorrow.' / 'The sprint is ending on Friday.'",
      "**Future Perfect (completion)**: 'The backup will have completed by morning.' / 'By Q4, we'll have implemented all security measures.'",
      "**Future Continuous (ongoing)**: 'We'll be monitoring the system over the weekend.' / 'You'll be learning these concepts throughout the course.'",
      "**Future Perfect Continuous (duration)**: 'By next year, we'll have been maintaining this codebase for three years.'",
    ],
    commonMistakes: [
      {
        incorrect: "I going to implement authentication.",
        correct: "I'm going to implement authentication.",
        explanation:
          "After 'going to', the main verb must be in the base form, not the -ing form.",
      },
      {
        incorrect: "I will be working on this ticket yesterday.",
        correct: "I was working on this ticket yesterday.",
        explanation:
          "Don't mix future forms with past time expressions. Use past forms for past events.",
      },
      {
        incorrect: "The deploy will complete until 3 PM.",
        correct: "The deploy will have completed by 3 PM.",
        explanation:
          "Use Future Perfect ('will have completed') to emphasize completion before a specific future time.",
      },
    ],

    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "If we don't increase server capacity, our user response times ___ (double) within two weeks.",
      options: ["will double", "going to double", "are going to double"],
      answer: "will double",
    },
  },
  vocabulary: [
    {
      item: "migrate",
      explanation: "To move data or systems from one environment to another",
      example: "We're going to migrate our database to the cloud.",
      pronunciation: "/maɪˈɡreɪt/",
    },
    {
      item: "deploy",
      explanation: "To release software to production",
      example: "We will have deployed the new feature by Friday.",
      pronunciation: "/dɪˈplɔɪ/",
    },
    {
      item: "refactor",
      explanation: "To restructure existing code without changing its function",
      example: "I'm going to refactor this nested function.",
      pronunciation: "/riːˈfæktər/",
    },
    {
      item: "implement",
      explanation: "To put a plan or system into practice",
      example: "We'll be implementing these security measures next quarter.",
      pronunciation: "/ˈɪmplɪment/",
    },
    {
      item: "scale",
      explanation: "To increase capacity to handle more users/load",
      example: "The system will scale automatically as user base grows.",
      pronunciation: "/skeɪl/",
    },
  ],
  scenario:
    "You're in a sprint planning meeting discussing the next development cycle.",
  speaking:
    "We're going to refactor the legacy authentication system next week. This work will have been completed by the end of the sprint, and we'll be testing it throughout the following week.",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [],
  compoundWords: [],
  globalAccentLab: [
    {
      accent: "American English (Silicon Valley)",
      speakerBio: "Sarah, Engineering Manager from San Francisco",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cross-cutting-module09-l01-accent-us.mp3",
      transcript:
        "We're going to scale our cloud infrastructure next quarter. By Q3, we'll have implemented all the security requirements. The team will be working remotely on this project.",
    },
    {
      accent: "British English (London)",
      speakerBio: "James, Principal Engineer from Manchester",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cross-cutting-module09-l01-accent-uk.mp3",
      transcript:
        "The migration will complete by Friday. We're meeting with the dev team tomorrow, and we'll have been testing the system for two weeks by that point.",
    },
  ],
  functionalChunks: {
    title: "Technical Planning Phrases",
    chunks: [
      {
        chunk: "By [time], we will have...",
        usage: "Emphasizing project milestones and completion dates",
      },
      {
        chunk: "We're going to...",
        usage: "Announcing planned team actions or initiatives",
      },
      {
        chunk: "This will result in...",
        usage: "Explaining outcomes of technical decisions",
      },
      {
        chunk: "We will be...",
        usage: "Describing ongoing processes or states",
      },
    ],
  },
  readingActivity: {
    title: "Reading: Technical Roadmap Planning",
    text: "In our upcoming quarterly planning session, we will review the current system architecture and identify potential bottlenecks. We're going to prioritize the implementation of microservices architecture, which will improve our system's scalability.\n\nBy the end of Q2, we will have completed the initial migration phase. During Q3, the team will be working on API optimization, and we anticipate that the new system will have been running in production for three months by year-end.\n\nThis transition will result in improved performance metrics and reduced infrastructure costs.",
    comprehensionQuestions: [
      {
        question: "What future form is used to describe planned actions?",
        answer: "'Going to' (We're going to prioritize...)",
      },
      {
        question:
          "Which future form emphasizes completion before a specific time?",
        answer: "Future Perfect (will have completed)",
      },
    ],
  },
  listeningActivity: {
    title: "Listening: Sprint Planning Discussion",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cross-cutting-module09-l01-listening.mp3",
    transcript:
      "Okay team, for this sprint we're going to focus on the payment integration. The testing phase will continue through Friday, and we will have deployed to staging by Wednesday. If everything goes smoothly, we'll be ready for production by end of next week.",
    comprehensionQuestions: [
      {
        question: "What are they going to focus on this sprint?",
        answer: "The payment integration",
      },
      {
        question: "When will they have deployed to staging?",
        answer: "By Wednesday",
      },
    ],
  },
}
