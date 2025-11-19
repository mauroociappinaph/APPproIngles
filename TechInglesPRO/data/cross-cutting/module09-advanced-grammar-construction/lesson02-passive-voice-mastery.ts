import { Lesson } from "../../../types"

export const lesson02: Lesson = {
  title: "Passive Voice Structures in Technical Writing",
  difficulty: "Intermediate",
  grammar: {
    title: "Passive Voice in Technical Contexts",
    explanation:
      "**Passive voice** is a grammatical structure where the subject of the sentence is acted upon, rather than performing the action. It's created using the verb 'to be' + past participle. While English teachers often discourage passive voice, it's essential in technical writing because it emphasizes objectivity, processes, and results.\n\n**Why Use Passive in Technical English:**\n1. **Objectivity**: Focuses on processes rather than who performs them\n2. **Formality**: Creates professional, impersonal tone\n3. **Logical Flow**: Emphasizes results and outcomes\n4. **Consistency**: Standard in documentation and reports\n\n**Passive Structure: be + past participle**\n- Present Simple: is/are tested → 'The code is tested'\n- Past Simple: was/were tested → 'The bug was fixed'\n- Future: will be tested → 'The feature will be implemented'\n- Perfect: has been tested → 'The system has been optimized'",
    usage:
      "Use passive voice when the process or result is more important than the person performing it. Technical documentation typically uses passive voice for describing algorithms, processes, and system behaviors.",
    examples: [
      "**Process descriptions**: 'The API request is processed by the server.' (Focus: how request handling works)",
      "**Security reports**: 'The vulnerability was discovered in the authentication module.' (Focus: what happened, not who found it)",
      "**Technical specs**: 'The data will be encrypted using AES-256.' (Focus: features and capabilities)",
      "**Maintenance logs**: 'The database has been optimized for better performance.' (Focus: what was accomplished)",
      "**Error reporting**: 'All tests must be passed before deployment.' (Focus: requirements, not team actions)",
      "**Archival records**: 'The legacy system was phased out in 2022.' (Focus: chronological facts)",
    ],
    commonMistakes: [
      {
        incorrect: "Our team will deploy the new version next week.",
        correct: "The new version will be deployed next week.",
        explanation:
          "In release notes and announcements, passive voice creates stronger focus on the event itself.",
      },
      {
        incorrect: "We implemented this feature using React.",
        correct: "This feature is built using React.",
        explanation:
          "Present Simple Passive is preferred for enduring characteristics and tech stack descriptions.",
      },
      {
        incorrect:
          "The developers debugged the issue after the user reported it.",
        correct: "The issue was debugged after the user reported it.",
        explanation:
          "Passive voice naturally handles 'unknown doer' situations without needing 'someone' or 'they'.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "Choose the most appropriate passive voice form for technical documentation.",
      options: [
        "is being processed",
        "has been processed",
        "was processed",
        "is processed",
      ],
      answer: "is processed",
    },
  },
  vocabulary: [
    {
      item: "implement",
      explanation: "To put a system or feature into practice",
      example: "The new authentication protocol was implemented last month.",
      pronunciation: "/ˈɪmplɪment/",
    },
    {
      item: "deploy",
      explanation: "To release software to production environment",
      example: "The application will be deployed to staging first.",
      pronunciation: "/dɪˈplɔɪ/",
    },
    {
      item: "optimize",
      explanation: "To improve performance or efficiency",
      example: "The algorithm has been optimized for large datasets.",
      pronunciation: "/ˈɒptɪmaɪz/",
    },
    {
      item: "configure",
      explanation: "To set up system settings and parameters",
      example: "The server is configured with high availability settings.",
      pronunciation: "/kənˈfɪɡər/",
    },
    {
      item: "process (verb)",
      explanation: "To handle or transform data systematically",
      example: "All requests must be processed within 100ms.",
      pronunciation: "/ˈprɒses/",
    },
  ],
  scenario:
    "You're writing technical documentation for an API that validates user credentials.",
  speaking:
    "The requests are received by the validation endpoint and processed immediately. If the credentials are verified, a JWT token is generated and returned. This entire process must be completed within 200 milliseconds.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [],
  compoundWords: [
    {
      item: "performance improvement",
      explanation: "An increase in system speed, efficiency, or capability",
      example:
        "Several performance improvements have been implemented in this release.",
    },
  ],
  readingActivity: {
    title: "Reading: System Architecture Documentation",
    text: "Our authentication system is designed with security and scalability in mind. User credentials are hashed using bcrypt algorithm and salt is applied to prevent rainbow table attacks. The JWT tokens are generated with an expiration time of 24 hours and must be refreshed before expiry.\n\nAll API endpoints are protected by middleware that validates the JWT token before processing requests. If validation fails, a 401 Unauthorized response is returned. Successful requests are processed according to the API specification and results are cached for performance optimization.\n\nThe entire system is monitored continuously and any security breaches are logged with detailed information for forensic analysis.",
    comprehensionQuestions: [
      {
        question:
          "How many passive voice structures do you count in the first paragraph?",
        answer: "3: 'are hashed', 'is applied', 'are generated'",
      },
      {
        question: "Why does technical documentation prefer passive voice?",
        answer:
          "It focuses on processes and results rather than who performs the actions",
      },
    ],
  },
}
