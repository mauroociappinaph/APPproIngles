import { Lesson } from "../../../types"

export const lesson04: Lesson = {
  title: "Building Complex Sentences for Technical Clarity",
  difficulty: "Advanced",
  grammar: {
    title: "Complex Sentence Structures",
    explanation:
      "**Complex sentences** combine independent and dependent clauses to express relationships, conditions, and sophisticated ideas. Unlike compound sentences (joined by coordinating conjunctions), complex sentences use subordinating conjunctions to show hierarchy and relationships.\n\n**Key Elements:**\n1. **Independent Clause**: A complete thought that can stand alone\n2. **Dependent Clause**: Needs an independent clause to be complete\n3. **Subordinating Conjunctions**: Words like 'although', 'because', 'when', 'if', 'while', 'since', 'unless'\n\n**Relative Clauses** provide additional information about nouns:\n- **Defining**: Essential information ('The developer who fixed the bug...')\n- **Non-defining**: Extra information ('The API, which was released last month,...')\n\n**Participle Clauses** (Present/Perfect) add efficiency:\n- Present: '...performing the task...' instead of '...which performs...'\n- Perfect: '...having completed the task...' instead of '...which had completed...'",
    usage:
      "Technical writing uses complex sentences to express nuanced relationships between concepts, show cause-and-effect, and provide detailed explanations without becoming verbose. They enable writers to create sophisticated technical narratives.",
    examples: [
      "**Subordinating Structures**: 'Although the algorithm runs efficiently, it consumes significant memory.' (Contrast relationship)",
      "**Relative Clauses**: 'The framework that supports TypeScript has better type checking than vanilla JavaScript.' (Defining clause)",
      "**Participle Clauses**: 'Having implemented the new caching layer, the team noticed a 40% performance improvement.' (Cause-effect sequence)",
      "**Embedded Clauses**: 'The problem arose because the function, which was deprecated in version 3.0, still relied on the old API.' (Multi-level relationships)",
      "**Temporal Relationships**: 'Once the database migration completes, users will experience faster load times.' (Time sequence)",
      "**Conditional Complexes**: 'Unless we refactor this component before the deployment, scalability issues will persist.' (Warning with condition)",
    ],
    commonMistakes: [
      {
        incorrect: "I need to refactor this code. It has performance issues.",
        correct:
          "Since this code has performance issues, I need to refactor it.",
        explanation:
          "Use subordinating conjunctions to combine related ideas into complex sentences rather than separate simple sentences.",
      },
      {
        incorrect: "The API which we built last year is now deprecated.",
        correct: "The API, which we built last year, is now deprecated.",
        explanation:
          "Use commas with non-defining relative clauses. Defining relative clauses don't need commas.",
      },
      {
        incorrect: "We implemented the feature after testing it thoroughly.",
        correct: "Having tested it thoroughly, we implemented the feature.",
        explanation:
          "Participle clauses are more concise and sophisticated than simple subordinating clauses.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "Choose the subordinate clause to create a precise technical explanation",
      options: [
        "which was developed in 2015",
        "because it was developed in 2015",
        "developed in 2015",
        "developing in 2015",
      ],
      answer: "which was developed in 2015",
    },
  },
  vocabulary: [
    {
      item: "framework",
      explanation: "A platform or set of tools for developing software",
      example:
        "React, which is a popular framework, provides reusable components.",
      pronunciation: "/ˈfreɪmwɜːrk/",
    },
    {
      item: "architecture",
      explanation: "The fundamental structure and design of a system",
      example:
        "The microservices architecture, which we adopted last year, has improved scalability.",
      pronunciation: "/ˈɑːrkɪtektʃər/",
    },
    {
      item: "optimize",
      explanation: "To make something more efficient",
      example:
        "Having optimized the database queries, response times improved significantly.",
      pronunciation: "/ˈɒptɪmaɪz/",
    },
    {
      item: "component",
      explanation: "A modular, reusable part of a software system",
      example: "The component that handles authentication must be refactored.",
      pronunciation: "/kəmˈpoʊnənt/",
    },
    {
      item: "scalability",
      explanation: "The ability to handle increased load gracefully",
      example:
        "Because scalability issues emerged, we implemented horizontal scaling.",
      pronunciation: "/ˌskeɪləˈbɪlɪti/",
    },
  ],
  scenario:
    "You're documenting a system redesign decision that involved multiple considerations and trade-offs.",
  speaking:
    "Although the monolithic architecture served us well initially, we decided to migrate to microservices because scalability requirements exceeded what the single application could handle. The framework, which was chosen for its component reusability, has enabled faster development cycles.",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [],
  compoundWords: [
    {
      item: "application programming interface",
      explanation:
        "A set of rules and protocols for accessing a software application",
      example:
        "The API, which was deprecated in version 2.0, still receives significant traffic.",
    },
  ],
  readingActivity: {
    title: "Reading: Technical Architecture Decision Document",
    text: "Our team decided to migrate from a monolithic application to a microservices architecture because the original system, which was built five years ago, could no longer handle the increasing user load. Although the monolith performed adequately for three years after launch, scalability became a critical concern once user adoption exceeded 100,000 monthly active users.\n\nThe framework we selected, having undergone extensive community testing, provides robust component isolation that prevents cascade failures. Since microservices require sophisticated deployment pipelines, we implemented continuous integration that automatically deploys services once all tests pass.\n\nWhile the initial migration required significant engineering effort, the system that emerged has proven far more resilient to traffic spikes, which occur predictably during peak hours.",
    comprehensionQuestions: [
      {
        question:
          "What is the main complex sentence structure used in paragraph 1?",
        answer: "Compound-complex with relative and subordinating clauses",
      },
      {
        question:
          "How does the author use complex sentences to show relationships?",
        answer:
          "To explain cause-effect, temporal sequences, and conditional relationships",
      },
    ],
  },
}
