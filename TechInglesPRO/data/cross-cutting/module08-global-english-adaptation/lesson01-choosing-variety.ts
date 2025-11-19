import { Lesson } from "../../../types"

export const lesson01: Lesson = {
  title: "Choosing English Variety for Professional Contexts",
  grammar: {
    title: "Decision Framework for English Varieties",
    explanation:
      'While English is used globally in tech, different varieties (American, British, Australian, etc.) have subtle differences. Understanding when to use each variety is crucial for effective international communication. The choice depends on factors like: company location, team composition, industry norms, and audience expectations.\n\n**Key Decision Factors:**\n- **Company Origin**: US-based tech companies tend to use American English (e.g., "story points", "icebox")\n- **Team Composition**: Mixed international teams benefit from clear, neutral terminology\n- **Industry Standards**: Some sectors prefer specific varieties\n- **Audience**: Stakeholders expect language that matches their business norms\n- **Documentation**: Technical writing often follows company guidelines',
    examples: [
      "American English: 'We're tracking this in the backlog with 5 story points.'",
      "British English: 'We've added this to the product backlog with 5 story points.'",
      "Neutral Global: 'We've added this task to our task tracking system - it should take about 5 points effort.'",
    ],
    commonMistakes: [
      {
        incorrect:
          "Let's table this discussion. (Using American English with British audience)",
        correct:
          "Let's postpone this discussion until next week. (Clear, universal)",
        explanation:
          "'To table' means postpone in American English, but means 'to discuss now' in British English"
},
    ],
    interactiveExercise: {
      type: "scenario-choice",
      question:
        "You're in a meeting with stakeholders from both the UK and US. Which approach works best?",
      options: [
        "Use only American English terms like 'story points' and 'backlog'",
        "Use only British English terms like 'product backlog' and 'sprint planning'",
        "Use neutral, clear terms like 'task tracking' and 'project planning'",
        "Mix both varieties randomly to show cultural awareness",
      ],
      answer:
        "Use neutral, clear terms like 'task tracking' and 'project planning'"
}
},
  vocabulary: [
    {
      item: "variety awareness",
      explanation:
        "Being conscious of different English dialects and their appropriate use in different contexts.",
      example:
        "Good variety awareness helps you communicate better with international teams."
},
    {
      item: "lingua franca",
      explanation:
        "A common language used for communication between speakers of different native languages.",
      example: "English serves as a lingua franca in the global tech industry.",
      pronunciation: "/ˈlɪŋɡwə ˈfræŋkə/"
},
    {
      item: "code-switching",
      explanation:
        "Alternating between two or more languages or language varieties in conversation.",
      example:
        "Code-switching between American and British English demonstrates linguistic flexibility.",
      pronunciation: "/ˈkoʊd ˈswɪtʃɪŋ/"
},
    {
      item: "business register",
      explanation:
        "The formal language variety used in professional communication.",
      example:
        "The business register requires careful choice of English variety for the audience."
},
    {
      item: "false friends",
      explanation:
        "Words that look similar in different languages/dialects but have different meanings.",
      example:
        '"Table" is a false friend between American and British English in business contexts.',
      pronunciation: "/fɔːls frɛndz/"
},
    {
      item: "accommodation theory",
      explanation:
        "The linguistic tendency to adjust speech to be more similar to communication partners.",
      example:
        "Accommodation theory explains why we naturally adopt our team's English variety.",
      pronunciation: "/əˌkɒməˈdeɪʃən ˈθɪəri/"
},
  ],
  scenario:
    "You're leading a project with team members from US, UK, and Australia. Choose appropriate English varieties for different stakeholders: US clients expect American English, UK partners need British terms, and Australian colleagues respond to clear, simple communication.",
  speaking:
    "Imagine you're presenting to three different audiences. Adapt your English variety:\n\n1. Silicon Valley investors (US): Use American English with 'story points', 'bandwidth', 'icebox'\n2. London consulting firm (UK): Use British English with 'product backlog', 'sprint planning'\n3. Mixed international team: Use neutral terms like 'task tracking', 'project planning'",
  speakingPracticeMode: "conversation",

  functionalChunks: {
    title: ${chunksMatch[0].match(/title:s*"([^"]*)"/)[1] ? JSON.stringify(chunksMatch[0].match(/title:s*"([^"]*)"/)[1]) : '"Functional Chunks"'},
    chunks: [
      {
        chunk: "Following American English convention...",
        usage:
          "Bringing attention to a difference in grammar/spelling when working in mixed teams."
},
      {
        chunk: "In British English, we'd say...",
        usage:
          "Explaining dialectal differences to higher-context team members."
},
      {
        chunk: "Is there a preference for British or American English here?",
        usage:
          "Politely asking about language variety expectations on new teams/projects."
},
    ]
  },

  phrasalVerbs: [
    {
      item: "look up to",
      explanation:
        "To admirar o respetar a alguien, especialmente en contextos profesionales.",
      example:
        "I really look up to the developers at Google for their technical expertise."
},
    {
      item: "catch up with",
      explanation:
        "Ponerse al día con alguien (también literal: alcanzar físicamente).",
      example:
        "Let's catch up with the latest industry trends at the conference."
},
    {
      item: "stand out",
      explanation:
        "Destacar o sobresalir, especialmente en contextos competitivos.",
      example: "Her technical writing really stands out in the industry."
},
  ],

    didYouKnow: "Research from MIT shows that multinational software teams achieve 25% better productivity when they establish clear language variety guidelines at project start. Teams that ignore dialect differences spend 10-15% of meeting time on misunderstandings related to false friends like 'to table a discussion' which means the opposite in American vs. British English."
};
