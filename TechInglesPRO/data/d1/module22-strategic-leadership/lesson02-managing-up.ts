import { Lesson } from "@/types"

export const lesson02: Lesson = {
  title: "Communicating with Executives (Managing Up)",
  grammar: {
    title: "Advanced Nominalization & Conciseness",
    explanation:
      "When communicating with executive stakeholders, language must be extremely concise and focused on impact. Use advanced nominalization (turning verbs/adjectives into nouns) to sound formal and abstract, and focus on business outcomes, not technical details.",
    rules: [
      {
        from: "We improved the system's performance.",
        to: "The performance improvement resulted in...",
      },
      {
        from: "We made the system more reliable.",
        to: "The increase in reliability led to...",
      },
      {
        from: "We decided to invest in new tech.",
        to: "The investment decision was driven by...",
      },
    ],
    examples: [
      "The **acceleration** of our deployment pipeline has led to a faster time-to-market.",
      "A **reduction** in system latency directly impacts user engagement **metrics**.",
      "Our **investment** in platform modernization will mitigate future security **vulnerabilities**.",
    ],
    commonMistakes: [
      {
        incorrect: "The accelerate of our pipeline has led to...",
        correct: "The acceleration of our deployment pipeline has led to...",
        explanation:
          "When using nominalization, ensure you use the correct noun form. The noun from the verb 'accelerate' is 'acceleration'.",
      },
      {
        incorrect: "Our investment will mitigate vulnerabilities of security.",
        correct:
          "Our investment will mitigate future security vulnerabilities.",
        explanation:
          "In English, adjectives ('security') typically come before the noun ('vulnerabilities'). Also, 'of security' is less concise.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "A ___ in system latency directly impacts user engagement metrics.",
      options: ["reduce", "reduction", "reducing"],
      answer: "reduction",
    },
  },
  vocabulary: [
    {
      item: "stakeholder",
      explanation:
        "(Recycled) A person with an interest in the business, especially an executive or investor.",
      example: "We need to present the Q3 results to the key stakeholders.",
    },
    {
      item: "KPI (Key Performance Indicator)",
      explanation:
        "(Recycled) A measurable value that demonstrates how effectively a company is achieving objectives.",
      example: "How does this technical initiative map to our business KPIs?",
    },
    {
      item: "bottom line",
      explanation:
        "A company's net income; the final result or most important factor.",
      example:
        "The bottom line is that this project will save us $2 million per year.",
    },
    {
      item: "mitigate risk",
      explanation: "To reduce the severity or impact of a potential problem.",
      example: "We need a strategy to mitigate the risk of a data breach.",
    },
    {
      item: "ROI (Return on Investment)",
      explanation:
        "A performance measure used to evaluate the efficiency of an investment.",
      example: "What is the projected ROI for this project?",
    },
    {
      item: "TCO (Total Cost of Ownership)",
      explanation:
        "A financial estimate to help buyers determine the direct and indirect costs of a product or system.",
      example:
        "While the initial price is higher, the TCO is lower over five years due to reduced maintenance costs.",
    },
    {
      item: "CapEx / OpEx (Capital / Operational Expenditure)",
      explanation:
        "CapEx are major purchases a company makes that are used over the long term. OpEx are the day-to-day expenses. Cloud services are typically OpEx.",
      example:
        "Migrating to the cloud will shift our spending from CapEx to OpEx, increasing financial flexibility.",
    },
    {
      item: "Compliance Risk",
      explanation:
        "The threat of legal or financial penalties due to a failure to comply with regulations.",
      example:
        "Failing to upgrade this system presents a significant compliance risk under GDPR.",
    },
    {
      item: "Could you repeat the main KPI?",
      explanation: "Pide que repitan una métrica de negocio clave.",
      example: "Sorry, what was that figure? Could you repeat the main KPI?",
    },
    {
      item: "Could you spell 'mitigate'?",
      explanation: "Pide que deletreen un término de negocio formal.",
      example: "Could you spell 'mitigate' for me, please?",
    },
    {
      item: "What does 'ROI' stand for?",
      explanation: "Pide el significado de un acrónimo financiero crucial.",
      example: "In your report, what does 'ROI' stand for?",
    },
  ],
  scenario:
    "You have 3 minutes in a meeting with the CTO. Explain the importance of a major, expensive infrastructure upgrade. Focus on business impact (ROI, risk mitigation) rather than technical details.",
  speaking:
    "The key takeaway is this: this investment will result in a 20% reduction in operational costs and will mitigate significant security risks, directly impacting our bottom line.",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [
    {
      item: "drill down",
      explanation:
        "To examine something in further detail. (Use with caution with executives; they usually prefer high-level views).",
      example:
        "We can drill down into the data if you'd like, but the summary is on the first slide.",
    },
    {
      item: "boil down to",
      explanation: "(Recycled) To be summarized as.",
      example:
        "It all boils down to one question: do we invest in growth or stability this year?",
    },
  ],
  compoundWords: [
    {
      item: "executive summary",
      explanation:
        "A brief overview of a long report, designed for high-level decision-makers.",
      example: "Just read the executive summary; it has all you need to know.",
    },
    {
      item: "business impact",
      explanation: "The effect that an event or project has on a business.",
      example: "Focus on the business impact, not the implementation details.",
    },
  ],
  didYouKnow:
    "The 'elevator pitch' is a key skill for managing up. The concept comes from the idea that you should be able to explain your project's value to an executive in the time it takes to share an elevator ride (about 30-60 seconds). It forces you to be concise and focus on the 'bottom line'.",
  functionalChunks: {
    title: "Framing Tech for Business",
    chunks: [
      {
        chunk:
          "This isn't a cost; it's an investment in our future scalability.",
        usage:
          "To frame a technical expense as a strategic business investment.",
      },
      {
        chunk:
          "To put it in business terms, this technical debt is costing us X in lost productivity each quarter.",
        usage: "To translate a technical problem into a financial impact.",
      },
      {
        chunk:
          "The primary business driver for this migration is risk mitigation.",
        usage:
          "To justify a technical project by connecting it to a core business need.",
      },
      {
        chunk:
          "This initiative will directly impact our [revenue/cost/retention] KPI by...",
        usage:
          "To connect your project's outcome to a specific, measurable business metric.",
      },
      {
        chunk:
          "The bottom line is, this project will either make us money or save us money.",
        usage: "A powerful, concise summary for a C-suite audience.",
      },
    ],
  },
  readingActivity: {
    title: "Reading: Executive Summary",
    text: "**Subject: Proposal for Platform Modernization Initiative**\n\nThis document outlines a proposal for a strategic investment in modernizing our core platform.\n\n**The Bottom Line**: Our current legacy system presents a significant and growing business risk, including security vulnerabilities and high operational expenditure (OpEx). This initiative is not a cost, but an investment in future-proofing our business.\n\n**Projected Outcomes**:\n- **Risk Mitigation**: A 70% reduction in critical security vulnerabilities.\n- **ROI**: A projected 25% reduction in OpEx, with an estimated ROI of 3x over 5 years.\n- **KPI Impact**: A direct positive impact on our 'Customer Retention' KPI through improved system reliability.\n\n**Recommendation**: Approval of the proposed budget to begin Phase 1.",
        comprehensionQuestions: [
      {
        question: "What is the primary motivation for this proposal?",
        answer:
          "To mitigate business risks like security vulnerabilities and high operational costs.",
      },
      {
        question: "What is one of the projected, quantifiable outcomes?",
        answer:
          "A 70% reduction in security vulnerabilities, a 25% reduction in OpEx, or a 3x ROI over 5 years.",
      },
  ],
},
}
