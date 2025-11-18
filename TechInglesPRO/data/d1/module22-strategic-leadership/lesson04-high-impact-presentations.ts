import { Lesson } from "@/types"

export const lesson04: Lesson = {
  title: "High-Impact Presentations: Rhetoric & Emphasis",
  grammar: {
    title: "Emphasis with Cleft Sentences & Inversions",
    explanation:
      "To make your arguments more forceful and memorable in high-impact presentations, use advanced rhetorical structures to add emphasis and formality. This helps you guide the audience's focus and make your key points more memorable.\n\n- **Cleft Sentences**: To focus on one part of a sentence. 'The team needs innovation.' -> '**What the team needs is** innovation.' / '**It's innovation that** the team needs.'\n\n- **Inversion**: To add formal emphasis, especially with negative adverbs. 'We had never faced such a challenge.' -> '**Never had we faced** such a challenge.'\n\n- **Rhetorical Questions**: To engage the audience and lead them to a conclusion. 'Where do we see ourselves in five years?'",
    examples: [
      "**It is our unique value proposition that** differentiates us from the competition.",
      "**Never before has** our portfolio boasted such diversity.",
      "**What we must focus on is** not just features, but the story we tell.",
      "This is not just a leap; it’s a quantum jump. **But how do we get there?**",
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "Complete the sentence using inversion: ___ faced such a challenge.",
      options: ["We had never", "Never we had", "Never had we"],
      answer: "Never had we",
    },
  },
  vocabulary: [
    {
      item: "technical debt",
      explanation:
        "(Metaphor) The implied cost of rework caused by choosing an easy solution now instead of using a better approach that would take longer.",
      example:
        "It's the accumulation of technical debt that is slowing our progress.",
    },
    {
      item: "architectural foundation",
      explanation:
        "(Metaphor) The fundamental design and structure of a system, compared to the foundation of a building.",
      example:
        "What we're building is a solid architectural foundation for the future.",
    },
    {
      item: "building a moat",
      explanation:
        "(Metaphor) Creating a strong competitive advantage around your business to protect it from competitors, like a moat around a castle.",
      example:
        "Our patent portfolio is how we are building a moat around our technology.",
    },
    {
      item: "data is the new oil",
      explanation:
        "(Metaphor) An analogy stating that data is a valuable resource, similar to oil, that can be refined to create value.",
      example:
        "This initiative is based on a simple premise: data is the new oil.",
    },
  ],
  scenario:
    "Prepare the opening for a high-impact presentation to the board, arguing for a major investment in AI. Use at least one cleft sentence and one strategic metaphor from the vocabulary list.",
  speaking:
    "Rephrase this simple statement to be more impactful using a cleft sentence: 'We need to focus on our customers.' Now, rephrase this using an inversion: 'We have rarely seen such a positive user response.'",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [],
  compoundWords: [
    {
      item: "thought experiment",
      explanation:
        "(Recycled) An imaginary scenario used to explore the implications of a theory.",
      example: "Let me propose a thought experiment to illustrate my point.",
    },
  ],
  didYouKnow:
    "In rhetoric, these structures are powerful because they disrupt the listener's expectations. A standard 'Subject-Verb-Object' sentence is easy to process. By inverting the order or splitting the sentence (clefting), you force the listener to pay closer attention to the part you want to emphasize. Functional Chunks: Using Strategic Analogies To draw a parallel, think of it as...",
  functionalChunks: {
    title: "Using Strategic Analogies",
    chunks: [
      {
        chunk: "In many ways, this is similar to...",
        usage: "To connect your idea to a more familiar concept.",
      },
      {
        chunk: "The best analogy for this is...",
        usage: "To present a powerful, clarifying comparison.",
      },
    ],
  },
  readingActivity: {
    title: "Reading: Excerpt from a Persuasive Speech",
    text: "Good morning. We are at a critical juncture. Some say our biggest challenge is the competition. I disagree. Our biggest challenge is our own technical debt.\n\n**It is this technical debt that** is slowing down our innovation. **It's our own complex systems that** are preventing us from serving our customers effectively.\n\n**Never before have we** had such a talented team of engineers. But we are asking them to build a skyscraper on a shaky foundation. **What we must invest in is** a new architectural foundation. **Not only will this** accelerate our development, **but it will also** allow us to build a real, sustainable moat around our business.",
    comprehensionQuestions: [
      {
        question:
          "What does the speaker use a cleft sentence to identify as the main challenge?",
        answer: "Technical debt ('It is this technical debt that...').",
      },
      {
        question: "What inversion does the speaker use to praise the team?",
        answer: "'Never before have we had such a talented team...'",
      },
    ],
  },
}
