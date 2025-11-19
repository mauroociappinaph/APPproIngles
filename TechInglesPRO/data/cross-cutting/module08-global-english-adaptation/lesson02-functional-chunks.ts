import { Lesson } from "../../../types"

export const lesson02: Lesson = {
  title: "Functional Chunks Across English Varieties",
  grammar: {
    title: "Common Functional Expressions in American vs British Tech English",
    explanation:
      "Certain functional expressions are used differently or have different forms in American and British English. Understanding these differences helps you adapt to different professional contexts.\n\n**Meeting Expressions:**\n- American: 'Let's touch base later', 'I'll follow up with you'\n- British: 'Let's have a catch-up', 'I'll be in touch'\n\n**Status Updates:**\n- American: 'That sounds good', 'I'm all set'\n- British: 'That sounds fine', 'I'm all sorted'\n\n**Emphasis and Confirmation:**\n- American: 'Make sure', 'Double-check'\n- British: 'Ensure', 'Double-check'",
    examples: [
      "American: 'Let's touch base tomorrow about the deployment.'",
      "British: 'Let's have a quick catch-up tomorrow about the deployment.'",
      "American: 'I'm all set with the requirements document.'",
      "British: 'I'm all sorted with the requirements document.'",
    ],
    commonMistakes: [
      {
        incorrect:
          "Let's have a catch-up. (Using British English in American corporate context)",
        correct:
          "Let's touch base. (American equivalent for business meetings)",
        explanation:
          "'Catch-up' is common in British English but sounds too casual in American business settings"
},
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "Complete the American expression: 'Let's ___ base tomorrow about the project.'",
      options: ["touch", "catch"],
      answer: "touch"
}
},
  vocabulary: [
    {
      item: "touch base",
      explanation:
        "To communicate briefly, usually to check progress or status (American English idiom).",
      example:
        "Let's touch base at the end of the day about the project's progress."
},
    {
      item: "be in touch",
      explanation:
        "To communicate later, similar to 'follow up' (British English idiom).",
      example: "I'll be in touch once I have reviewed the code changes."
},
    {
      item: "catch-up",
      explanation:
        "An informal meeting to discuss progress or updates (British English idiom).",
      example: "Let's have a quick catch-up over coffee."
},
    {
      item: "all set",
      explanation: "Ready to proceed or completed (American English idiom).",
      example: "The deployment is all set for tomorrow morning."
},
    {
      item: "all sorted",
      explanation: "Everything is ready or organized (British English idiom).",
      example: "Everything is all sorted for the software release."
},
    {
      item: "make sure",
      explanation:
        "To ensure or confirm that something happens (American English).",
      example: "Make sure the security tests are completed before deployment."
},
    {
      item: "ensure",
      explanation:
        "To make certain that something happens (British English, formal contexts).",
      example: "We should ensure that all requirements are clearly documented."
},
  ],
  scenario:
    "You're working with international teams: American colleagues from NYC, British colleagues from London, and Indian colleagues from Bangalore. Use appropriate functional chunks for each group while maintaining clear technical communication.",
  speaking:
    "Adapt your language for these scenarios:\n\n1. **Lead a meeting update** (use appropriate expressions for status updates)\n2. **Schedule follow-up meetings** (use locally appropriate scheduling language)\n3. **Confirm project readiness** (use variety-appropriate confirmation expressions)",
  speakingPracticeMode: "conversation",

  functionalChunks: {
    title: ${chunksMatch[0].match(/title:s*"([^"]*)"/)[1] ? JSON.stringify(chunksMatch[0].match(/title:s*"([^"]*)"/)[1]) : '"Functional Chunks"'},
    chunks: [
      {
        chunk: "I'm all set / I'm all sorted",
        usage:
          "American and British respectively - confirming readiness for next steps"
},
      {
        chunk: "Let's touch base / Let's have a quick catch-up",
        usage:
          "American and British respectively - proposing informal meetings"
},
      {
        chunk: "That sounds good / That sounds fine",
        usage: "American and British respectively - agreeing with suggestions"
},
      {
        chunk: "Make sure / Ensure",
        usage:
          "American and British respectively - confirming actions will be taken"
},
      {
        chunk: "I'll follow up / I'll be in touch",
        usage:
          "American and British respectively - promising future communication"
},
    ]
  },

  phrasalVerbs: [
    {
      item: "touch base",
      explanation:
        "To communicate briefly for status update (American English, very common in business).",
      example: "Let's touch base after the sprint demo to discuss next steps."
},
    {
      item: "catch up",
      explanation:
        "To reach someone who is ahead, or to exchange updates (universal but used differently).",
      example: "I need to catch up on the latest industry trends."
},
    {
      item: "follow up",
      explanation:
        "To take further action or check on progress after an initial contact.",
      example: "I'll follow up with the team about the deployment timeline."
},
  ],

  compoundWords: [],

    didYouKnow: "The Harvard Business Review found that cross-functional teams using consistent functional language (like 'touch base' vs 'catch-up') resolve communication issues 30% faster. Inconsistent expressions can lead to 'false urgency' misunderstandings where important communications are filed incorrectly by receivers."
};
