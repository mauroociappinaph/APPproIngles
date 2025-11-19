import { Lesson } from "../../../types"

export const lesson06: Lesson = {
  title: "Modal Verbs in Technical Contexts",
  difficulty: "Advanced",
  grammar: {
    title: "Modal Verbs for Technical Communication",
    explanation:
      "**Modal verbs** are auxiliary verbs that express degrees of certainty, obligation, possibility, and necessity. They are essential in technical English because they allow speakers to express nuanced relationships between evidence, conclusions, and recommendations.\n\n**Degrees of Certainty:**\n- **High Certainty**: 'must' - logical necessity ('Memory usage must be optimized')\n- **Medium Certainty**: 'should', 'ought to' - recommendations ('Code should be refactored')\n- **Low Certainty**: 'may', 'might', 'could' - possibility ('Results may vary')\n- **Negative**: 'cannot', 'can't' - impossibility ('Configuration cannot be null')\n\n**Obligation vs. Recommendation:**\n- **Strong Obligation**: 'must' - requirements ('Users must authenticate')\n- **Recommendation**: 'should' - best practices ('Logs should be structured')\n- **Permission**: 'may' - allowed but optional ('Parameters may be null')\n- **Prohibition**: 'must not', 'cannot' - forbidden ('Cache must not exceed 1GB')",
    usage:
      "Technical discussions use modals to express requirements (RFCs), recommendations (best practices), speculations (hypotheses), and constraints (system limitations). They help navigate the complex relationship between 'what is' and 'what should be' in technical systems.",
    examples: [
      "**Requirements/Specifications**: 'The API must accept JSON payloads only. Parameters may be optional, but authentication cannot be bypassed.'",
      "**Recommendations/Best Practices**: 'Developers should follow the established naming conventions. Code reviews ought to be mandatory.'",
      "**Possibility/Capability**: 'The system might handle 1000 concurrent users. We could implement caching to improve performance.'",
      "**Obligation/Necessity**: 'Security patches must be applied immediately. Users cannot access restricted areas.'",
      "**Speculative/Conditional**: 'This approach might solve the scalability issue. The server could be configured differently.'",
      "**Ethical/Legal**: 'Data must comply with GDPR. Personal information must not be stored unencrypted.'",
    ],
    commonMistakes: [
      {
        incorrect: "The database could crash during high load.",
        correct: "The database might crash during high load.",
        explanation:
          "'Might' expresses possibility/caution; 'could' often implies capability or past conditional ('could have'). Use 'might' for future possibilities.",
      },
      {
        incorrect: "Users can save their settings.",
        correct: "Users may save their settings.",
        explanation:
          "'May' expresses permission/granting; 'can' expresses ability/capability. Use 'may' for permissions, 'can' for technical capability.",
      },
      {
        incorrect: "The code will error if not handled.",
        correct: "The code will error unless properly handled.",
        explanation:
          "Provide more specific conditions. 'Unless' creates clearer cause-effect relationships than just 'if'.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "Choose the modal verb for expressing technical capability",
      options: [
        "must authenticate",
        "should authenticate",
        "may authenticate",
        "can authenticate",
      ],
      answer: "can authenticate",
    },
  },
  vocabulary: [
    {
      item: "authenticate",
      explanation: "To verify the identity of a user or system",
      example: "Users must authenticate before accessing protected resources.",
      pronunciation: "/ɔːˈθentɪkeɪt/",
    },
    {
      item: "encrypt",
      explanation: "To convert data into a coded format for security",
      example: "Sensitive data must be encrypted during transmission.",
      pronunciation: "/ɪnˈkrɪpt/",
    },
    {
      item: "validate",
      explanation: "To check if something meets specified criteria",
      example: "Input parameters should be validated before processing.",
      pronunciation: "/ˈvælɪdeɪt/",
    },
    {
      item: "comply",
      explanation: "To follow rules or standards",
      example: "Systems must comply with industry security standards.",
      pronunciation: "/kəmˈplaɪ/",
    },
    {
      item: "optimize",
      explanation: "To improve efficiency and performance",
      example: "Algorithms should be optimized for better performance.",
      pronunciation: "/ˈɒptɪmaɪz/",
    },
  ],
  scenario:
    "You're writing system requirements and explaining constraints to the development team.",
  speaking:
    "To ensure security, users must authenticate using OAuth2. Data must be encrypted in transit, and sessions may expire after 24 hours. However, the API should support token refresh to improve user experience. Administrators might need to revoke tokens in emergency situations.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "back up",
      explanation: "To create copies of data for recovery purposes",
      example: "Data must be backed up regularly to prevent loss.",
    },
  ],
  compoundWords: [
    {
      item: "technical requirement",
      explanation: "A specification that must be met for proper functioning",
      example: "System availability should meet the technical requirements.",
    },
  ],
  readingActivity: {
    title: "Reading: System Security Requirements",
    text: "All user authentication must occur via OAuth2 protocol. Passwords must not be stored in plain text and encryption algorithms should use AES-256. Session tokens may expire after 24 hours, but users should be able to refresh them seamlessly.\n\nAPI endpoints must validate all input parameters, and malformed requests cannot be processed. Security headers must be present on all responses, and CORS policy should restrict cross-origin requests appropriately.\n\nIn case of security breaches, the system must log all suspicious activities and administrators should be notified immediately. Backup procedures must run automatically, but manual backups may be initiated when necessary.",
    comprehensionQuestions: [
      {
        question:
          "Identify three modal verbs used for expressing obligation in the text.",
        answer: "must (appearing multiple times), should, cannot",
      },
      {
        question: "How do modal verbs help define system constraints?",
        answer:
          "They specify requirements (must), recommendations (should), permissions (may), and prohibitions (cannot)",
      },
    ],
  },
}
