import { Lesson } from "../../../types";

export const lesson01: Lesson = {
  title: "Managing Teams",
  grammar: {
    title: "Advanced Modals (would have, could have, should have)",
    explanation:
      "Use modals to discuss hypothetical past situations, which is key for analyzing decisions and outcomes.",
    usage:
      "As a leader, you use these modals in retrospectives and post-mortems to analyze past events without placing blame. 'We should have...' suggests a learning opportunity for the team, while 'We could have...' explores alternative paths that weren't taken. This language fosters a culture of continuous improvement.",
    examples: [
      "We **should have** anticipated this issue. (Critique/Regret)",
      "We **could have** used a different approach, but this one also works. (Past Possibility)",
      "If I had known, I **would have** fixed it immediately. (Hypothetical Result)",
    ],
    commonMistakes: [
      {
        incorrect: "We should have anticipate this issue.",
        correct: "We should have anticipated this issue.",
        explanation:
          "After a perfect modal ('should have', 'could have'), always use the past participle of the verb (e.g., 'anticipated', 'used', 'fixed').",
      },
      {
        incorrect: "If I would have known, I would have fixed it.",
        correct: "If I had known, I would have fixed it.",
        explanation:
          "This is a Third Conditional sentence. The 'if' clause requires the Past Perfect ('had known'), not a modal verb.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "We ___ have used a different approach, but this one also works.",
      options: ["should", "could", "would"],
      answer: "could",
    },
  },
  vocabulary: [
    {
      item: "leadership",
      explanation: "La acción de liderar un grupo de personas u organización.",
      example: "Good leadership is crucial for the team's success.",
    },
    {
      item: "roadmap",
      explanation:
        "Un plan estratégico que define un objetivo o resultado deseado y los pasos para alcanzarlo.",
      example: "The product roadmap shows our goals for the next year.",
    },
    {
      item: "mentoring",
      explanation: "Guiar o aconsejar a un colega con menos experiencia.",
      example: "I enjoy mentoring junior developers.",
    },
    {
      item: "delegate",
      explanation:
        "Confiar una tarea o responsabilidad a otra persona, generalmente de menor rango.",
      example: "A good leader knows when to delegate tasks.",
    },
    {
      item: "cross-functional",
      explanation:
        "Compuesto por personas de diferentes áreas funcionales (e.g., ingeniería, diseño, producto).",
      example: "We work in cross-functional teams to build features.",
    },
    {
      item: "tech stack",
      explanation: "(Recycled) The set of technologies used.",
      example:
        "As a leader, you need to make decisions about the team's tech stack.",
    },
    {
      item: "scalability",
      explanation: "(Recycled) The system's ability to handle growth.",
      example: "Our roadmap must include plans for future scalability.",
    },
    {
      item: "achievement",
      explanation: "(Recycled) A successful accomplishment.",
      example:
        "Mentoring junior developers is a key achievement for any leader.",
    },
  ],
  scenario:
    "Guiar a desarrolladores junior y tomar decisiones técnicas como líder de equipo.",
  speaking:
    "We should have allocated more time for testing. For the next sprint, we could have one person focus exclusively on QA.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "hand over",
      explanation: "Delegar o transferir responsabilidad a alguien.",
      example: "I will hand over the project to the new team lead.",
    },
    {
      item: "bring forward",
      explanation: "Adelantar la fecha de algo.",
      example: "The client asked us to bring forward the deadline.",
    },
  ],
  compoundWords: [
    {
      item: "product roadmap",
      explanation:
        "Un plan de alto nivel que muestra cómo un producto evolucionará con el tiempo.",
      example: "The new feature is on the product roadmap for Q4.",
    },
    {
      item: "task ownership",
      explanation:
        "Tener la responsabilidad total de una tarea de principio a fin.",
      example: "We encourage task ownership in our team.",
    },
  ],
  didYouKnow:
    "In retrospectives, the 'Five Whys' is a simple technique to find the root cause of a problem. You start with the problem (e.g., 'The deployment failed') and ask 'Why?' five times. Each answer forms the basis of the next question. This helps move from blaming people ('Who made a mistake?') to understanding systemic issues ('Why did our process allow this mistake to happen?').",
  functionalChunks: {
    title: "Functional Chunks: Mentoring & Guidance",
    chunks: [
      {
        chunk: "Have you thought about approaching it this way?",
        usage: "To suggest an alternative without being direct.",
      },
      {
        chunk: "That's a good start. Let's think about the edge cases.",
        usage:
          "To provide encouraging feedback while guiding the conversation forward.",
      },
      {
        chunk: "Let me show you how I would approach this.",
        usage: "To demonstrate leadership through example.",
      },
    ],
  },
  pronunciationClinic: {
    title: "Pronunciation Focus: Leadership Language",
    explanation:
      "Clear pronunciation of leadership terms helps you sound more confident and authoritative.",
    examples: [
      {
        term: "delegate",
        phonetic: "/ˈdɛlɪɡeɪt/",
        tip: "Stress the second syllable and don't forget the 't' at the end.",
      },
      {
        term: "mentoring",
        phonetic: "/ˈmɛntɔːrɪŋ/",
        tip: "The middle syllable gets secondary stress.",
      },
      {
        term: "roadmap",
        phonetic: "/ˈroʊdmæp/",
        tip: "Two syllables, with stress on the first.",
      },
    ],
  },
};
