import { Lesson } from "../../../types"

export const lesson01: Lesson = {
  title: "Simplification & Clarity",
  grammar: {
    title: "Advanced Idioms & Multicultural Communication Strategies",
    explanation:
      "**Master the complete idiom spectrum for professional multicultural communication.**\n\n" +
      "**Idiom Usage Matrix (Safe vs Risky):**\n\n" +
      "**✅ SAFE for Multicultural Teams (High Clarity, Low Risk):**\n" +
      "• 'Think outside the box' → generally acceptable (innovation)\n" +
      "• 'Hit the ground running' → OK for formal teams\n" +
      "• 'Get your hands dirty' → acceptable in tech contexts\n\n" +
      "**⚠️ REPRASE for ELF (Risky but Common):**\n" +
      "• 'Bite off more than you can chew' → 'Take on too much work'\n" +
      "• 'Beat around the bush' → 'Avoid the main topic'\n" +
      "• 'Piece of cake' → 'Very easy/simple'\n" +
      "• 'Under the weather' → 'Not feeling well'\n\n" +
      "**Advanced ELF Substitute Strategies:**\n" +
      "1. **Literal Translation + Clarification**: Idiom → Meaning → Direct equivalent\n" +
      "2. **Cultural Bridge**: Consider shared business concepts\n" +
      "3. **Progressive Disclosure**: Use idiom → Pause for understanding → Explain if needed\n" +
      "4. **Context-Sensitive Alternatives**: Formal vs casual, team dynamics",

    usage:
      "**Professional ELF Communication Framework:** Choose based on audience, context, and relationship strength. Technical teams often accept some idioms while international stakeholders prefer direct communication. 'Hit the ground running' works in agile teams but may confuse external partners.",

    examples: [
      // Safe Idioms for Tech Teams
      "**Acceptable**: 'We need to **think outside the box** for this UX challenge.'",
      "**Widely Understood**: 'The new team member **hit the ground running**.'",
      "**Common in Business**: 'Let's **get our hands dirty** with some real code.'",

      // ELF Replacements (High Clarity)
      "**Instead of 'Beat around the bush'**: 'Please address the main issue directly.'",
      "**Instead of 'Bite off more than you can chew'**: 'Don't accept more work than you can complete.'",
      "**Instead of 'Piece of cake'**: 'This task is straightforward.'",
      "**Instead of 'Under the weather'**: 'I'm not feeling well today.'",

      // Technical Idiom Spectrum
      "**Safe**: 'Move the needle' (create impact) ✓",
      "**Rephrase**: 'Boil the ocean' → 'Attempt something impossible'",
      "**Safe**: 'Fail fast' (learn quickly from failures) ✓",
      "**Rephrase**: 'Lift and shift' → 'Migrate without changes'",
      "**Safe**: 'Ship it' (release product) ✓",

      // Register-Specific Usage
      "**Formal Business**: 'On the same page' works universally ✓",
      "**Team Communication**: 'Circle back' often acceptable ✓",
      "**Client Presentations**: Always rephrase risky idioms ⚠️",
      "**Cross-cultural Teams**: Prefer direct technical terms 🎯",
    ],

    commonMistakes: [
      {
        incorrect: "Let's kick this off and hit the ground running.",
        correct: "Let's start and begin working effectively immediately.",
        explanation:
          "In multicultural teams, combine multiple idioms creates comprehension barriers.",
      },
      {
        incorrect: "The solution was a piece of cake.",
        correct: "The solution was straightforward and simple.",
        explanation: "Food idioms are often confusing for non-native speakers.",
      },
      {
        incorrect: "Don't beat around the bush about the deadline.",
        correct: "Please address the deadline issue directly.",
        explanation: "Indirect idioms can seem evasive rather than concise.",
      },
      {
        incorrect: "We're biting off more than we can chew.",
        correct: "We're accepting more work than we can complete effectively.",
        explanation:
          "Animal idioms often require cultural context that may not translate.",
      },
      {
        incorrect: "The team is under the weather with this deployment.",
        correct: "The team is struggling with this deployment challenge.",
        explanation:
          "Health idioms can be misinterpreted for actual medical issues.",
      },
      {
        incorrect: "Let's not reinvent the wheel here.",
        correct:
          "Let's use existing solutions that have already proven effective.",
        explanation:
          "While widely used, this idiom may confuse literal thinkers.",
      },
    ],

    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "In a multicultural team meeting, instead of 'Don't **bite off more than you can chew**, you should say: 'Don't ___ more work than you can complete.'",
      options: ["accept", "create", "avoid"],
      answer: "accept",
    },
  },
  vocabulary: [
    {
      item: "ambiguous",
      explanation: "Having more than one possible meaning.",
      example: "Your instructions were ambiguous, so the team was confused.",
    },
    {
      item: "concise",
      explanation: "Giving a lot of information clearly and in a few words.",
      example: "Please keep your updates concise in the stand-up meeting.",
    },
    {
      item: "jargon",
      explanation:
        "Special words or expressions used by a particular profession or group that are difficult for others to understand.",
      example:
        "Try to avoid too much technical jargon when speaking to the sales team.",
    },
    {
      item: "plain English",
      explanation:
        "A style of writing and speaking that is clear and avoids complicated language.",
      example: "The documentation should be written in plain English.",
    },
  ],
  scenario:
    "You need to explain a complex technical problem to a multicultural team. Rephrase your explanation to be as simple and clear as possible, avoiding idioms and complex phrasal verbs.",
  speaking:
    "Explain the concept of a 'pull request' to someone who is new to software development, using only simple, direct language.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "spell out",
      explanation: "To explain something in a very clear way with details.",
      example: "Could you spell out exactly what you need me to do?",
    },
    {
      item: "get across",
      explanation: "Successfully communicate an idea.",
      example:
        "I tried to get my point across, but I'm not sure they understood.",
    },
  ],
  compoundWords: [
    {
      item: "common ground",
      explanation: "A shared basis of mutual interest or agreement.",
      example: "Let's find some common ground to start the discussion.",
    },
  ],
    didYouKnow: "English as a Lingua Franca (ELF) is used by approximately 1.5 billion speakers worldwide who communicate in English for practical purposes, not necessarily as native speakers. In business contexts like software development, ELF communication focuses on mutual understanding rather than grammatical perfection. Functional Chunks: Simplifying Your Message In other words... To rephrase what you just said more simply.",
};
