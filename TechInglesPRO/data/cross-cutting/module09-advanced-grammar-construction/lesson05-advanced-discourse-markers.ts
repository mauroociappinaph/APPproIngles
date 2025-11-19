import { Lesson } from "../../../types"

export const lesson05: Lesson = {
  title: "Advanced Discourse Markers for Technical Presentations",
  difficulty: "Advanced",
  grammar: {
    title: "Discourse Markers in Technical Communication",
    explanation:
      "**Discourse markers** are linguistic signposts that guide listeners or readers through a sequence of ideas. In technical English, they create logical flow, show relationships between concepts, and enhance persuasive arguments.\n\n**Key Categories:**\n1. **Additive**: 'Furthermore', 'Moreover', 'Additionally' - add information\n2. **Contrastive**: 'However', 'Nevertheless', 'On the other hand' - show differences\n3. **Causal**: 'Therefore', 'Consequently', 'As a result' - show cause-effect\n4. **Temporal**: 'Subsequently', 'Initially', 'Finally' - sequence events\n5. **Illocutionary**: 'Frankly', 'Regrettably', 'Interestingly' - express attitude\n\n**Hedging Language** softens statements for diplomacy:\n- 'It seems that...', 'This suggests...', 'It's likely that...'\n- Avoids absolute claims while maintaining precision\n\n**Rhetorical Devices** enhance technical arguments:\n- 'Not only... but also...' (emphasis)\n- 'The question is whether...' (hypothetical)\n- 'The point is that...' (summarization)",
    usage:
      "Technical presentations use discourse markers to structure complex information, guide audiences through problem-solution sequences, and establish credibility through nuanced expression. They help transform data dumps into compelling narratives.",
    examples: [
      "**Structuring Solutions**: 'Initially, we identified three potential approaches. However, further analysis revealed that only one was viable. On the other hand, this approach required additional resources.'",
      "**Hedged Claims**: 'It appears that the optimization would improve performance by approximately 15%, though this depends on specific use cases.'",
      "**Causal Logic**: 'The system failed because of resource constraints. Therefore, we implemented horizontal scaling, which consequently reduced response times by 40%.'",
      "**Rhetorical Emphasis**: 'Not only does this architecture improve scalability, but it also enhances maintainability. The question is whether we can justify the initial investment.'",
      "**Attitudinal Markers**: 'Regrettably, the legacy system is no longer sufficient. Nevertheless, we can migrate gradually to avoid downtime.'",
      "**Temporal Flow**: 'Firstly, we'll analyze the current bottlenecks. Subsequently, we'll prioritize optimization opportunities. Ultimately, this will result in improved user experience.'",
    ],
    commonMistakes: [
      {
        incorrect:
          "We have three options. Number one: use caching. Number two: optimize database. Number three: implement CDN.",
        correct:
          "We have three options: firstly, implement caching; secondly, optimize the database; and thirdly, deploy a CDN.",
        explanation:
          "Use ordinal adverbs (firstly, secondly, thirdly) and semi-colons for structured, formal enumeration instead of abrupt numbering.",
      },
      {
        incorrect: "This might work. But we need to be careful.",
        correct:
          "This might work. However, we need to be careful about implementation challenges.",
        explanation:
          "Use sophisticated contrastive markers like 'however' instead of informal 'but' for technical discussions.",
      },
      {
        incorrect:
          "The results show improvement. So we recommend this approach.",
        correct:
          "The results show measurable improvement. Consequently, we recommend implementing this approach.",
        explanation:
          "Replace informal 'so' with formal consequential markers like 'consequently' or 'therefore' in recommendations.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "Choose the discourse marker that best connects these technical ideas",
      options: [
        "However",
        "Interestingly",
        "Subsequently",
        "Nevertheless",
        "Consequently",
      ],
      answer: "Nevertheless",
    },
  },
  vocabulary: [
    {
      item: "bottleneck",
      explanation: "A point where a system slows down due to limited resources",
      example: "The database queries became a bottleneck during peak hours.",
      pronunciation: "/ˈbɒtlnek/",
    },
    {
      item: "scalability",
      explanation: "The ability to handle increased load efficiently",
      example: "Horizontal scaling addressed our scalability concerns.",
      pronunciation: "/ˌskeɪləˈbɪlɪti/",
    },
    {
      item: "optimize",
      explanation: "To improve performance and efficiency",
      example:
        "Consequently, we optimized the algorithm for better performance.",
      pronunciation: "/ˈɒptɪmaɪz/",
    },
    {
      item: "migration",
      explanation: "The process of moving data or systems to a new platform",
      example:
        "The database migration, however, revealed additional complexity.",
      pronunciation: "/maɪˈɡreɪʃən/",
    },
    {
      item: "implementation",
      explanation: "The act of putting a plan or system into practice",
      example: "Nevertheless, the implementation proceeded as scheduled.",
      pronunciation: "/ˌɪmplɪmenˈteɪʃən/",
    },
  ],
  scenario:
    "You're presenting a technical solution to stakeholders, explaining trade-offs and justifying your recommendation.",
  speaking:
    "Initially, we considered three architectural approaches. However, the monolithic architecture proved insufficient for our scale requirements. Consequently, microservices emerged as the optimal solution. Nevertheless, migration will require significant initial investment. Ultimately, the benefits will outweigh these costs.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [],
  compoundWords: [],
  didYouKnow:
    "The most effective technical communicators use discourse markers strategically. Studies show that clarity improves by 30% when presentations use logical connectors, and audience comprehension increases significantly when speakers use markers to signal important transitions.",
}
