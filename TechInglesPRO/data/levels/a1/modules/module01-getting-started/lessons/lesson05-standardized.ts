import { createLessonTemplate } from "../../../../../schemas/lesson-builder"

// Estandarización completa de Lesson 05: Learning in Context
export const lesson05 = createLessonTemplate(
  "a1",
  "module01-getting-started",
  "lesson05-standardized",
)
  .setTitle("Learning in Context: How Your Brain Works")
  .setDifficulty("Beginner")
  .setObjective(
    "Understand how the brain processes language and learn to leverage both explicit and implicit learning strategies for accelerated language acquisition",
  )
  .addVocabulary([
    {
      item: "context",
      explanation:
        "The situation where a word is used that helps determine its meaning.",
      example:
        "Learning vocabulary in context helps words stick better than memorizing lists.",
      pronunciation: "/ˈkɒntɛkst/",
    },
    {
      item: "pattern",
      explanation: "A regular, repeated way of doing or achieving something.",
      example:
        "The most experienced developers instinctively recognize code patterns.",
      pronunciation: "/ˈpætərn/",
    },
    {
      item: "intuition",
      explanation:
        "The ability to understand something immediately without conscious reasoning.",
      example:
        "Great programmers develop an intuition for where bugs are most likely to hide.",
      pronunciation: "/ˌɪntjuˈɪʃən/",
    },
    {
      item: "fluency",
      explanation:
        "The ability to use language smoothly, accurately, and naturally.",
      example:
        "The goal of this course is not just accuracy, but true linguistic fluency.",
      pronunciation: "/ˈfluːənsi/",
    },
    {
      item: "analysis",
      explanation:
        "The careful examination of something to understand its structure.",
      example:
        "Code analysis tools help identify potential security vulnerabilities.",
      pronunciation: "/əˈnæləsɪs/",
    },
    {
      item: "framework",
      explanation:
        "A basic structure or system for organizing and solving problems.",
      example: "React is a popular framework for building user interfaces.",
      pronunciation: "/ˈfreɪmwɜːrk/",
    },
  ])
  .addPhrasalVerbs([
    {
      item: "pick up",
      explanation: "To learn or acquire something gradually through practice.",
      example:
        "You'll pick up programming concepts faster through hands-on coding.",
      pronunciation: "/pɪk ʌp/",
    },
    {
      item: "figure out",
      explanation:
        "To understand or solve something through thinking and analysis.",
      example: "I need to figure out why this API call is failing.",
      pronunciation: "/ˈfɪɡər aʊt/",
    },
    {
      item: "get the hang of",
      explanation: "To learn how to do something successfully after practice.",
      example: "I'm just getting the hang of this new development workflow.",
      pronunciation: "/ɡɛt ðə hæŋ ɒv/",
    },
    {
      item: "work through",
      explanation:
        "To deal with a problem or process systematically until completion.",
      example: "Let's work through this debugging process step by step.",
      pronunciation: "/wɜːrk θruː/",
    },
  ])
  .addCompoundWords([
    {
      item: "top-down",
      explanation:
        "Approaching problems from the general overview to specific details.",
      example:
        "A top-down approach starts with the overall architecture before diving into components.",
      pronunciation: "/ˈtɒp daʊn/",
    },
    {
      item: "bottom-up",
      explanation:
        "Building from detailed components up to overall system understanding.",
      example:
        "Understanding individual code snippets before seeing the full application is bottom-up learning.",
      pronunciation: "/ˈbɒtəm ʌp/",
    },
  ])
  .setGrammar({
    title: "Explicit vs. Implicit Learning and Adverbs vs. Adjectives",
    explanation: `**Two Learning Systems:**

**1. Explicit Learning:** Conscious, analytical processing where you actively study and apply rules. This involves deliberate thought and can feel effortful, like learning coding theory from documentation.

**2. Implicit Learning:** Unconscious, intuitive pattern recognition developed through exposure and usage. This happens automatically, like absorbing feature/bug patterns through code reading.

**Adverb vs. Adjective Distinction:** Adjectives describe nouns (accurate analysis), adverbs describe actions/verbs/states (analyze accurately). Getting this right is crucial for clear technical communication.`,
    usage: `Programming demands both learning systems. Explicit knowledge gives you the theoretical foundation (algorithms, design patterns), while implicit learning hones your intuitive problem-solving abilities. Language learning follows the same principles - explicit grammar rules plus implicit pattern absorption through extensive practice.`,
    rules: [
      {
        from: "Explicit Learning",
        to: "Deliberate, conscious rule acquisition and application",
      },
      {
        from: "Implicit Learning",
        to: "Unconscious pattern recognition through practice",
      },
      {
        from: "Adjective",
        to: "Describes nouns: quick analysis, accurate result",
      },
      {
        from: "Adverb",
        to: "Describes actions: analyze quickly, work accurately",
      },
    ],
    examples: [
      "**Explicit Learning:** You consciously memorize 'functions return values' then apply it deliberately.",
      "**Implicit Learning:** You automatically spot 'code smell' patterns after months of reviewing code.",
      "**Adjectival Use:** This is an accurate analysis / He made a conscious decision.",
      "**Adverbial Use:** The developer analyzed accurately / They consciously avoided the issue.",
    ],
    commonMistakes: [
      {
        incorrect: "The test runs accurate.",
        correct: "The test runs accurately.",
        explanation:
          "Adverbs (accurately) modify verbs. 'Accurate' is an adjective that describes nouns.",
      },
      {
        incorrect: "They learn instinctive the framework.",
        correct: "They learn the framework instinctively.",
        explanation:
          "Adverbs modify the verb 'learn'. Place 'instinctively' after the verb.",
      },
      {
        incorrect: "The deployment processed smooth.",
        correct: "The deployment processed smoothly.",
        explanation:
          "'Smooth' is an adjective. Use the adverb 'smoothly' to modify verbs.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "After months of practice, she processes algorithm problems ___.",
      options: ["intuitive", "intuitively", "intuition"],
      answer: "intuitively",
    },
  })
  .setDidYouKnow(
    "The human brain can process 11 million bits of information per second through implicit learning channels, but only 50 bits per second through conscious explicit processing. This explains why the best developers 'just know' when something feels wrong - their implicit learning system has absorbed thousands of good/bad code patterns without them realizing it!",
  )
  .setFunctionalChunks({
    title: "Learning & Development Expressions",
    chunks: [
      {
        chunk: "I'm getting the hang of it.",
        usage: "Expressing gradual progress in mastering a new skill or tool.",
      },
      {
        chunk: "Could you walk me through it?",
        usage: "Requesting a step-by-step explanation of a process or concept.",
      },
      {
        chunk: "I need to work through this systematically.",
        usage:
          "Indicating a deliberate, structured approach to problem-solving.",
      },
      {
        chunk: "It just clicked for me.",
        usage:
          "Describing the moment of sudden understanding after struggling.",
      },
      {
        chunk: "How did you figure that out?",
        usage: "Asking about the reasoning or process behind a solution.",
      },
    ],
  })
  .setScenario(
    "As a team lead, explain to your junior developers why regular code reviews and pair programming are as valuable for language learning as they are for technical skill development. Discuss how deliberate practice (explicit) and pattern recognition (implicit) work together in both programming and language acquisition.",
  )
  .setSpeaking(
    "Consider how you learn new technologies. Do you prefer studying documentation first (explicit learning) or diving in and experimenting (implicit learning)? Both approaches are valuable - the key is finding the right balance for your learning style.",
    "conversation",
  )
  .setReadingActivity({
    title: "Reading: Dual-Process Learning Theory in Tech",
    text: `System 1 and System 2 thinking, as described by psychologist Daniel Kahneman, perfectly explains how experienced developers work. System 2 (explicit) is slow, deliberate, and effortful - this is the analytical brain studying algorithms and system design. System 1 (implicit) is fast, automatic, and intuitive - this is the expert instantly spotting where a bug likely lurks or recognizing a familiar architectural pattern.

In development, explicit learning builds your theoretical foundations: data structures, design patterns, best practices. Implicit learning refines your instincts: code smells, debugging shortcuts, architectural intuition. Great programmers master both systems. The most effective learning engages both: deliberate study combined with extensive hands-on practice.

Language learning operates identically. Grammar rules and vocabulary require explicit learning, but fluency demands implicit pattern absorption. That's why extensive reading, listening, and conversation accelerate progress far more than isolated grammar drills.`,
    comprehensionQuestions: [
      {
        question:
          "According to Kahneman's theory, which system is slow and deliberate?",
        answer: "System 2 (explicit learning).",
      },
      {
        question: "Which system helps experts spot bugs intuitively?",
        answer: "System 1 (implicit learning).",
      },
      {
        question:
          "How does the article recommend combining both learning systems?",
        answer:
          "Through deliberate study combined with extensive hands-on practice.",
      },
    ],
  })
  .setListeningActivity({
    title: "Listening: A Quick Question",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l05_listening.mp3",
    transcript:
      "Interviewer: How do you approach learning new technologies?\n\nSenior Dev: I use both explicit and implicit learning. I start with documentation (explicit) to understand the theory, then I build small projects to get the hang of it (implicit). It's like riding a bike - you can read about balance and pedaling, but you only really learn by riding.\n\nInterviewer: Do you think programming is more art or science?\n\nSenior Dev: It's both. The science is explicit knowledge: algorithms, data structures, clean code principles. The art is implicit intuition that comes from experience - knowing when to refactor, how to balance technical debt, when something just feels right.",
    comprehensionQuestions: [
      {
        question:
          "What does the developer do first when learning a new technology?",
        answer: "She reads the documentation to understand the theory.",
      },
      {
        question:
          "How does the developer compare programming to riding a bike?",
        answer: "Both require practice to master beyond just studying theory.",
      },
      {
        question: "What does the developer say is the 'art' of programming?",
        answer: "Implicit intuition that comes from experience.",
      },
    ],
  })
  .setPronunciationClinic({
    title: "Pronunciation Clinic: Rising Intonation",
    explanation:
      "Adverbs carry important meaning and often receive stress in sentences. Understanding adverb pronunciation helps convey precision in technical discussions. Adverbs describing actions typically get stronger stress than those describing states.",
    examples: [
      {
        term: "analyzes ACCURATELY",
        phonetic: "/ˈænəlaɪzɪz əˈkjʊrətli/",
        tip: "Adverbs get stress, especially when contrasting. 'Accurately' is the key information.",
      },
      {
        term: "INSTINCTIVELY knows",
        phonetic: "/ɪnˈstɪŋktɪvli noʊz/",
        tip: "The stress shifts to important adverbs. 'Instinctively' contrasts with deliberate learning.",
      },
      {
        term: "processes SMOOTHLY",
        phonetic: "/ˈprɒsɛsɪz ˈsmuːðli/",
        tip: "Adverbs like 'smoothly' often get sentence-final stress for emphasis.",
      },
      {
        term: "consciously DECIDES",
        phonetic: "/ˈkɒnʃəsli dɪˈsaɪdz/",
        tip: "Adverbs differentiating method get stress. 'Consciously' contrasts with instinctively.",
      },
    ],
  })
  .setGlobalAccentLab([
    {
      accent: "American English (Boston)",
      speakerBio: "Tom, Full-Stack Developer from Boston, Massachusetts",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l05_accent_us_bos.mp3",
      transcript:
        "I love how explicit learning gives you the theory, but implicit learning makes you REALLY get the hang of it. It's like cramming for an exam versus actually knowing the material. The latter works instinctively.",
    },
    {
      accent: "Australian English (Melbourne)",
      speakerBio: "Sarah, Frontend Developer from Melbourne, Australia",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l05_accent_au_mel.mp3",
      transcript:
        "The brain is amazing at pattern recognition. If you're learning React, you pick up the concepts theoretically at first, then instinctively you just know how the components should fit together. It's bloody brilliant!",
    },
    {
      accent: "Scottish English (Glasgow)",
      speakerBio: "Ian, Backend Developer from Glasgow, Scotland",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l05_accent_scot.mp3",
      transcript:
        "Explicit learning is fine, but nothing beats working through problems deliberately. You'll figure out the solutions instinctively. The conscious brain teaches you the rules, the implicit brain makes them automatic.",
    },
  ])
  .build()
