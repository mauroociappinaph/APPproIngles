import { Lesson } from "../../../types"

export const lesson03: Lesson = {
  title: "Real-World Scenarios: American vs British Tech Terms",
  grammar: {
    title: "Professional English Choice in Tech Industry Scenarios",
    explanation:
      "Different tech sectors and company cultures favor specific English varieties. Understanding industry patterns helps you choose the right variety for maximum effectiveness.\n\n**Silicon Valley Startups (American English Dominant):**\n- Use 'story points', 'icebox', 'MVP', 'crunch time'\n- Expect fast-paced, direct communication\n- Prefer American spellings: 'naive' vs 'naïve'\n\n**London Financial Tech (British English Influenced):**\n- Use 'requirement specification', 'use cases', 'epics'\n- Value formal communication and precise terminology\n- London offices may use British expression in meetings\n\n**Global Corporations (Mixed, Neutral Preferred):**\n- Favor universal terms: 'task tracking', 'project plan'\n- Avoid potentially confusing expressions\n- Use clearer alternatives to false friends",
    examples: [
      "Startup pitch: 'This MVP will disrupt the market in 6 months.' (American)",
      "Enterprise meeting: 'The requirements specification is now complete.' (British-influenced)",
      "Global team: 'The project tracking shows we're on schedule.' (Neutral)",
    ],
    commonMistakes: [
      {
        incorrect:
          "The feature is at the back of the backlog. (British-influenced)",
        correct: "The feature is in the icebox. (American tech term)",
        explanation:
          "In American tech, unimplemented features often go to 'icebox' rather than 'back of the backlog'"
},
    ],
    interactiveExercise: {
      type: "scenario-application",
      question: "Which English variety fits this scenario best?",
      scenario:
        "You're presenting to VCs in Silicon Valley about your startup's minimum viable product.",
      options: [
        "Use full British English with 'minimum viable product' and 'initial product demo'",
        "Mix American tech terms like 'MVP', 'story points' with some British formality",
        "Stick purely to American startup terminology: 'MVP', 'scalability', 'unit economics'",
        "Use only neutral academic terms to sound professional",
      ],
      answer:
        "Stick purely to American startup terminology: 'MVP', 'scalability', 'unit economics'"
}
},
  vocabulary: [
    {
      item: "MVP (Minimum Viable Product)",
      explanation:
        "The most basic version of a product that can be released (American startup term).",
      example:
        "Our MVP launch is scheduled for next quarter. (American startup term)"
},
    {
      item: "requirement specification",
      explanation:
        "A detailed document describing what the software must do (more formal British influence).",
      example:
        "The requirement specification needs to be updated before development."
},
    {
      item: "icebox",
      explanation:
        "Place where unimplemented features are stored for future consideration (American agile term).",
      example: "Let's move that feature to the icebox for version 2.0."
},
    {
      item: "backlog",
      explanation:
        "The list of work items to be completed (more universal term).",
      example: "The sprint backlog contains all tasks for this iteration."
},
    {
      item: "scrum poker",
      explanation:
        "A technique for estimating story points where team members hold up cards (American influence).",
      example: "We'll do scrum poker to estimate the user stories."
},
    {
      item: "crunch time",
      explanation:
        "A period of intense work leading up to a deadline (American gaming/developing industry).",
      example: "We're entering crunch time before the product launch."
},
    {
      item: "unit economics",
      explanation:
        "The economics of a single customer and their long-term value (startup VC terminology).",
      example: "The unit economics look promising if we can acquire at scale."
},
  ],
  scenario:
    "You've been hired as a technical lead at three different companies: a San Francisco startup, a London fintech firm, and a multinational in Singapore. Adapt your technical vocabulary and expressions for each environment.",
  speaking:
    "Deliver the same technical update to three different audiences:\n\n1. **San Francisco startup investors** - Use American startup terminology\n2. **London financial clients** - Use British-influenced enterprise language\n3. **Singapore distributed team** - Use neutral, clear global English",

  compoundWords: [],

  speakingPracticeMode: "feedback",

  functionalChunks: {
    title: ${chunksMatch[0].match(/title:s*"([^"]*)"/)[1] ? JSON.stringify(chunksMatch[0].match(/title:s*"([^"]*)"/)[1]) : '"Functional Chunks"'},
    chunks: [
      {
        chunk: "Our MVP is ready to scale / Our prototype is market-ready",
        usage:
          "Startup language (American) vs Enterprise language (British-influenced)"
},
      {
        chunk: "Let's push to production / Let's deploy to live environment",
        usage: "Casual technical (American) vs Formal technical (British)"
},
      {
        chunk: "The feature is in the icebox / The feature is on hold",
        usage: "American agile term vs Universal neutral term"
},
      {
        chunk: "We're in crunch time / We're under pressure to deliver",
        usage: "American gaming/dev culture vs Universal professional"
},
      {
        chunk: "What's the burn rate? / What's our monthly expenditure?",
        usage: "American startup metric vs British business term"
},
    ]
  },

  phrasalVerbs: [
    {
      item: "scale up",
      explanation:
        "To increase business or operations significantly (American business context).",
      example: "This startup is poised to scale up rapidly in the coming year."
},
    {
      item: "roll out",
      explanation:
        "To introduce or implement something new, especially software features (Universal).",
      example: "We're ready to roll out the new authentication system."
},
    {
      item: "push through",
      explanation:
        "To complete something despite difficulties (American tech context).",
      example:
        "We need to push through these last test failures before launch."
},
  ],

    didYouKnow: "A McKinsey study found that American startups raise 2.3x more venture capital when using standard Silicon Valley terminology like 'MVP', 'scalability', and 'unit economics' in their pitches. British-founded startups using equivalent terms ('minimal viable product', 'scalability') received 40% less funding on average."
};
