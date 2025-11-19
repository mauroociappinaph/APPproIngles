import { Lesson } from "../../../types"

export const lesson03: Lesson = {
  title: "Conditional Forms in Technical Problem-Solving",
  difficulty: "Intermediate",
  grammar: {
    title: "Conditionals in Technical Contexts",
    explanation:
      "**Conditional** structures express situations that depend on other conditions. They use 'if' + specific verb forms to create hypotheses about cause-and-effect relationships, solutions, and potential scenarios. Technical discussions rely heavily on conditionals for planning, debugging, and presenting hypotheses.\n\n**Zero Conditional (General truths)**: 'If + Present Simple, ... Present Simple'\n- Used for: General laws, processes, always-true technical facts\n- Example: 'If you press Ctrl+C, the process terminates.'\n\n**First Conditional (Real future possibilities)**: 'If + Present Simple, ... will'\n- Used for: Likely outcomes, planning, warnings\n- Example: 'If we don't optimize the query, performance will degrade.'\n\n**Second Conditional (Hypothetical present/future)**: 'If + Past Simple, ... would'\n- Used for: Hypothetical solutions, debugging scenarios, 'what if' analysis\n- Example: 'If we used Redis caching, response time would be faster.'\n\n**Third Conditional (Past unreal/hypothetical)**: 'If + Past Perfect, ... would have'\n- Used for: Post-mortems, lessons learned, alternative histories\n- Example: 'If we'd implemented monitoring earlier, we would have detected the issue sooner.'",
    usage:
      "In technical work, conditionals help analyze problems, propose solutions, and explain consequences. They enable precise communication about what happens 'if' certain conditions are met.",
    examples: [
      "**Zero Conditional (Processes/Systems)**: 'If the server receives 500 concurrent requests, it distributes the load.' / 'If you run 'npm install', dependencies get installed.'",
      "**First Conditional (Planning/Warnings)**: 'If we deploy during peak hours, users will experience downtime.' / 'If this test fails, we'll need to investigate the database connection.'",
      "**Second Conditional (Hypothetical Solutions)**: 'If we increased server capacity, we would handle more traffic.' / 'If you were to use TypeScript, you'd get better type checking.'",
      "**Third Conditional (Post-mortems)**: 'If we'd run the integration tests, we would have caught this bug earlier.' / 'If the documentation had been clearer, fewer tickets would have been filed.'",
      "**Mixed Conditionals (Present result of past actions)**: 'If we had chosen React initially, our component library would be much more consistent.'",
      "**Inverted Conditionals (Formal)**: 'Should you encounter this error, restart the server.' (More polite than 'If you encounter...')",
    ],
    commonMistakes: [
      {
        incorrect: "If we will deploy tomorrow, users will be affected.",
        correct: "If we deploy tomorrow, users will be affected.",
        explanation:
          "First Conditional uses Present Simple (not 'will') in the 'if' clause.",
      },
      {
        incorrect: "If we used caching, users are happier.",
        correct: "If we used caching, users would be happier.",
        explanation:
          "Second Conditional uses 'would' for hypothetical present/future results.",
      },
      {
        incorrect: "If I'll have time, I call you back.",
        correct: "If I have time, I'll call you back.",
        explanation:
          "Don't use future forms in conditional clauses. Use present forms for future meaning.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "Choose the conditional form for debugging a performance issue.",
      options: [
        "If we analyze the logs, performance will improve",
        "If we analyzed the logs, performance would improve",
        "If we analyzed the logs, performance improved",
        "If we had analyzed the logs, performance would have improved",
      ],
      answer: "If we analyzed the logs, performance would improve",
    },
  },
  vocabulary: [
    {
      item: "hypothesis",
      explanation: "A proposed explanation or solution that can be tested",
      example: "My hypothesis is that the memory leak causes the crashes.",
      pronunciation: "/haɪˈpɒθəsɪs/",
    },
    {
      item: "scenario",
      explanation: "A situation or set of conditions, especially hypothetical",
      example: "In this edge case scenario, the API would time out.",
      pronunciation: "/sɪˈnɑːriəʊ/",
    },
    {
      item: "debug",
      explanation: "To identify and remove errors from software",
      example: "If we debug this function, the app would run faster.",
      pronunciation: "/diːˈbʌɡ/",
    },
    {
      item: "optimize",
      explanation: "To improve efficiency and performance",
      example:
        "Should we optimize the database queries, response time would improve.",
      pronunciation: "/ˈɒptɪmaɪz/",
    },
    {
      item: "scalability",
      explanation: "The ability of a system to handle increased load",
      example:
        "If we implement horizontal scaling, our service would be more robust.",
      pronunciation: "/ˌskeɪləˈbɪlɪti/",
    },
  ],
  scenario:
    "You're discussing potential solutions for a performance bottleneck in a system architecture review.",
  speaking:
    "If we implement caching at this layer, response times would be much faster. However, if we don't address the database queries first, the overall improvement would be minimal. What do you think - should we start with optimization or caching?",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "work out",
      explanation: "To develop or resolve a solution",
      example:
        "If we work out this algorithm, the processing would be 50% faster.",
    },
  ],
  compoundWords: [
    {
      item: "edge case",
      explanation: "An unusual or extreme scenario that can cause problems",
      example: "Should this edge case occur, the system would fail gracefully.",
    },
  ],
  didYouKnow:
    "The word 'bug' in programming dates back to 1947 when Admiral Grace Hopper found an actual insect causing a computer malfunction. 'Debugging' was born! Conditionals are essential for writing clean, testable code - 'if/else' statements are fundamental to programming logic.",
}
