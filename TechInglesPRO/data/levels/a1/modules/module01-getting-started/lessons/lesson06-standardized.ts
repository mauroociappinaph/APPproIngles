import { createLessonTemplate } from "../../../../../schemas/lesson-builder"

// Estandarización completa de Lesson 06: Thinking in Systems
export const lesson06 = createLessonTemplate(
  "a1",
  "module01-getting-started",
  "lesson06-standardized",
)
  .setTitle("Thinking in Systems: Top-Down & Bottom-Up")
  .setDifficulty("Beginner")
  .setObjective(
    "Master compound adjectives and understand different approaches to problem-solving, system design, and learning in technical environments",
  )
  .addVocabulary([
    {
      item: "system",
      explanation:
        "A set of connected things that work together to accomplish a goal.",
      example:
        "Sometimes you need to understand the whole system before fixing a bug.",
      pronunciation: "/ˈsɪstəm/",
    },
    {
      item: "component",
      explanation: "An individual part that makes up a larger system.",
      example: "Each React component should handle its own state management.",
      pronunciation: "/kəmˈpoʊnənt/",
    },
    {
      item: "architecture",
      explanation: "The overall design and structure of a system or software.",
      example:
        "A good architecture makes the codebase easier to maintain and scale.",
      pronunciation: "/ˈɑːrkɪtektʃər/",
    },
    {
      item: "approach",
      explanation: "A way of dealing with or thinking about a problem.",
      example:
        "Different programmers prefer different approaches to problem-solving.",
      pronunciation: "/əˈproʊtʃ/",
    },
    {
      item: "strategy",
      explanation: "A plan designed to achieve a particular goal or result.",
      example:
        "Our release strategy involves phased rollouts to minimize risk.",
      pronunciation: "/ˈstrætədʒi/",
    },
    {
      item: "isolation",
      explanation: "The state of being separated or tested independently.",
      example:
        "Unit tests run in isolation to ensure each function works correctly.",
      pronunciation: "/ˌaɪsəˈleɪʃən/",
    },
  ])
  .addPhrasalVerbs([
    {
      item: "break down",
      explanation:
        "To divide something complex into simpler, more manageable parts.",
      example: "Let's break down this complex problem into smaller tasks.",
      pronunciation: "/breɪk daʊn/",
    },
    {
      item: "build up",
      explanation:
        "To gradually create or develop something from smaller parts.",
      example:
        "We can build up the application incrementally, testing each component.",
      pronunciation: "/bɪld ʌp/",
    },
    {
      item: "scale up",
      explanation: "To make a system bigger or handle more load.",
      example:
        "Our architecture needs to scale up to handle millions of users.",
      pronunciation: "/skeɪl ʌp/",
    },
    {
      item: "work around",
      explanation:
        "To find a way to solve a problem without directly fixing it.",
      example: "We found a workaround for the API limitation.",
      pronunciation: "/wɜːrk əˈraʊnd/",
    },
  ])
  .addCompoundWords([
    {
      item: "top-down",
      explanation:
        "Starting with the big picture and breaking down into details.",
      example: "Top-down design begins with the overall system requirements.",
      pronunciation: "/ˈtɒp daʊn/",
    },
    {
      item: "bottom-up",
      explanation: "Building from small components up to the complete system.",
      example:
        "Bottom-up development starts with individual functions before integration.",
      pronunciation: "/ˈbɒtəm ʌp/",
    },
    {
      item: "problem-solving",
      explanation: "The process of finding solutions to difficult situations.",
      example: "Different people approach problem-solving in different ways.",
      pronunciation: "/ˈprɑːbləm sɑːlvɪŋ/",
    },
  ])
  .setGrammar({
    title: "Compound Adjectives and Process Descriptions",
    explanation: `**Compound Adjectives:** Words like 'top-down' are created when two adjectives are joined with a hyphen to modify a noun. They describe qualities, directions, or methods.

**Top-down vs Bottom-up:** These describe the direction of thinking or building processes. The hyphen connects the directional words ('top' and 'down', 'bottom' and 'up') to create single modifying adjectives.

**Context Matters:** Compound adjectives can describe approaches, strategies, processes, and thinking styles. They're especially common in technical fields.`,
    usage: `In software development, compound adjectives like 'top-down' describe architectural approaches, while in education 'bottom-up' might describe learning methods. These are especially common when discussing methodologies, strategies, or processes.`,
    rules: [
      {
        from: "Compound adjectives",
        to: "Adjective1 + hyphen + Adjective2 + noun (bottom-up process)",
      },
      {
        from: "Directional compounds",
        to: "Direction + hyphen + Movement + noun (top-down approach)",
      },
      {
        from: "Method description",
        to: "Modifier + hyphen + Direction + Strategy (agile development)",
      },
    ],
    examples: [
      "**Directional:** The team used a top-down approach / We built the system bottom-up.",
      "**Methodological:** This is a bottom-up design pattern / They're using a top-down strategy.",
      "**Technical Context:** The architecture follows a top-down design / The tests use a bottom-up approach.",
      "**Process Description:** Breaking down problems requires top-down thinking / Building solutions works bottom-up.",
    ],
    commonMistakes: [
      {
        incorrect: "This is a process bottom up.",
        correct: "This is a bottom-up process.",
        explanation: "Compound adjectives come before the noun they modify.",
      },
      {
        incorrect: "We use a top down approach.",
        correct: "We use a top-down approach.",
        explanation:
          "Hyphenate compound adjectives when they come before nouns.",
      },
      {
        incorrect: "The process is bottomup.",
        correct: "The process is bottom-up.",
        explanation: "Always use a hyphen in compound adjectives for clarity.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "The development team chose a ___ to build the new feature.",
      options: [
        "bottom-up approach",
        "approach bottom-up",
        "up approach bottom",
      ],
      answer: "bottom-up approach",
    },
  })
  .setDidYouKnow(
    "NASA's Apollo program was famously top-down: they started with the goal of landing on the moon, then systematically worked down through every required technology, inventing new fields like avionics and rocketry. Modern startups often use bottom-up approaches: they build small, working products first, then scale up based on what the market actually wants!",
  )
  .setFunctionalChunks({
    title: "Problem-Solving and Process Expressions",
    chunks: [
      {
        chunk: "Let's take a step back and think about this systemically.",
        usage:
          "Suggesting a holistic approach to understanding a complex problem.",
      },
      {
        chunk: "How does this fit into the bigger picture?",
        usage: "Connecting a specific issue to the overall system or goal.",
      },
      {
        chunk: "We're building this from the ground up.",
        usage: "Describing a bottom-up, foundational approach to development.",
      },
      {
        chunk: "Let me break this down for you.",
        usage:
          "Offering to explain something complex by dividing it into simpler parts.",
      },
      {
        chunk: "That depends on the approach we take.",
        usage:
          "Acknowledging that multiple valid solutions exist based on methodology.",
      },
    ],
  })
  .setScenario(
    "As a senior developer reviewing a junior's code, explain how their 'break everything into tiny functions' approach is actually a sophisticated bottom-up strategy. Contrast this with the top-down approach of waterfall planning, and explain when each approach works best in modern software development.",
  )
  .setSpeaking(
    "When debugging this issue, I'm taking a top-down approach. Let me first understand the overall system flow, then break down where the problem might be occurring. This systematic method ensures we don't miss the big picture.",
    "conversation",
  )
  .setReadingActivity({
    title: "Reading: Architecture Wars - Top-Down vs Bottom-Up",
    text: `Two technical leads were debating how to restructure the company's e-commerce platform. The CTO preferred a top-down approach: "We need to define the entire system architecture first - microservices vs monolith, cloud providers, data stores. Only then can we start building."

The Lead Architect argued for bottom-up: "Let's start small. Build one clean service that handles user authentication perfectly. Once that works flawlessly, add the next piece. Let the system evolve organically from working components."

Both approaches have merit. Top-down ensures consistent architecture and prevents technical debt accumulation. Bottom-up allows rapid iteration and real user feedback. The team eventually chose a hybrid: top-down planning for overall architecture, with bottom-up implementation that could pivot based on real requirements.

The key insight: successful systems often require both perspectives - the visionary's bird's-eye view and the craftsman's detailed foundation.`,
    comprehensionQuestions: [
      {
        question: "What does the CTO prefer?",
        answer:
          "A top-down approach, defining the entire system architecture first.",
      },
      {
        question: "What is the advantage of bottom-up implementation?",
        answer: "It allows rapid iteration and real user feedback.",
      },
      {
        question: "What hybrid approach did they choose?",
        answer: "Top-down planning with bottom-up implementation.",
      },
    ],
  })
  .setListeningActivity({
    title: "Listening: A Quick Question",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l06_listening.mp3",
    transcript: `Senior Developer: So you're new to this codebase. Let me explain our architecture from a top-down perspective. At the highest level, we have three main components: the web client, the API layer, and the database.

The web client handles user interactions and makes requests to our REST API. The API layer processes those requests and interacts with the database. Each component has well-defined responsibilities.

If you think bottom-up, each individual function and class should be well-designed first, then integrated into larger systems. Testing should happen in isolation before integration testing.

Both approaches are valuable. Top-down gives you the map. Bottom-up ensures every path is walkable.`,
    comprehensionQuestions: [
      {
        question: "How many main components does the system have?",
        answer: "Three: web client, API layer, and database.",
      },
      {
        question: "What does bottom-up focus on first?",
        answer:
          "Individual functions and classes should be well-designed first.",
      },
      {
        question: "What does top-down provide according to the speaker?",
        answer: "It gives you the map.",
      },
    ],
  })
  .setPronunciationClinic({
    title: "Pronunciation Clinic: Rising Intonation",
    explanation:
      "Compound adjectives have specific stress patterns that affect how they sound. Understanding these patterns makes you sound more professional when describing approaches or methodologies.",
    examples: [
      {
        term: "TOP-down approach",
        phonetic: "/ˈtɒp daʊn əˈproʊtʃ/",
        tip: "First syllable stress on the first word. 'TOP' gets the strongest emphasis.",
      },
      {
        term: "bottom-UP strategy",
        phonetic: "/ˈbɒtəm ʌp ˈstrætədʒi/",
        tip: "Stress falls on the second element. 'UP' carries the meaning contrast.",
      },
      {
        term: "system-LEVEL design",
        phonetic: "/ˈsɪstəm ˈlɛvəl dɪˈzaɪn/",
        tip: "Both words get stress when conveying technical specificity.",
      },
      {
        term: "WATER-fall model",
        phonetic: "/ˈwɔːtərˌfɔl ˈmɑːdl/",
        tip: "Trademarked terms keep their original stress. 'WATER' is stressed.",
      },
    ],
  })
  .setGlobalAccentLab([
    {
      accent: "British English (Oxford)",
      speakerBio: "Dr. Elizabeth Chen, Architecture Consultant from Oxford",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l06_accent_uk_oxf.mp3",
      transcript:
        "One must understand the trade-offs between top-down and bottom-up architecture. The former ensures system coherence, while the latter allows for evolutionary design. In practice, one needs both approaches in one's toolkit.",
    },
    {
      accent: "Singaporean English (Singapore)",
      speakerBio: "Rajesh Kumar, Tech Lead from Singapore",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l06_accent_sg.mp3",
      transcript:
        "In our team, we use a very systematic approach. We start with the big picture - top-down architecture - then we build each component carefully from the bottom-up. This hybrid method works well for our scale.",
    },
    {
      accent: "Canadian English (Vancouver)",
      speakerBio: "Melissa Thompson, Senior Developer from Vancouver",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l06_accent_ca_van.mp3",
      transcript:
        "It's fascinating how thinking systematically about problems changes everything. The way you approach a system - whether top-down or bottom-up - really affects the quality of your solution.",
    },
  ])
  .build()
