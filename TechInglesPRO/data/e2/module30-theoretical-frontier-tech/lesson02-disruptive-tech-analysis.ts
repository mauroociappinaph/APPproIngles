import { Lesson } from "@/types"

export const lesson02: Lesson = {
  title: "Disruptive Tech: AI Ethics, Quantum, BioTech",
  grammar: {
    title: "Advanced Speculation & Scenario Analysis",
    explanation:
      "Use advanced hypothetical and speculative language to explore the potential long-term impacts and ethical dilemmas of disruptive technologies. This involves complex conditionals and modals of possibility.",
    examples: [
      "**Were quantum computing to become mainstream**, it would render all current encryption obsolete overnight.",
      "**One must consider the ethical ramifications** of using bioinformatics for human enhancement.",
      "**A potential scenario is that** advanced AI could solve climate change, but at what cost to human autonomy?",
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "Which sentence is a formal, speculative hypothetical?",
      options: [
        "If quantum computing becomes mainstream...",
        "When quantum computing becomes mainstream...",
        "Were quantum computing to become mainstream...",
      ],
      answer: "Were quantum computing to become mainstream...",
    },
  },
  vocabulary: [
    {
      item: "AI (Artificial Intelligence)",
      explanation:
        "(Recycled) Discussed here in the context of AGI (Artificial General Intelligence) and its ethical dilemmas.",
      example: "The debate around AI ethics is becoming increasingly urgent.",
    },
    {
      item: "quantum computing",
      explanation:
        "(Recycled) Computing that uses quantum-mechanical phenomena.",
      example: "Quantum computing could revolutionize drug discovery.",
    },
    {
      item: "bioinformatics",
      explanation:
        "(Recycled) The science of collecting and analyzing complex biological data.",
      example: "Bioinformatics raises new questions about genetic privacy.",
    },
    {
      item: "heuristics",
      explanation:
        "A practical approach to problem solving or self-discovery that is not guaranteed to be optimal but is sufficient for the immediate goals.",
      example:
        "AI often uses heuristics to find good-enough solutions to complex problems.",
    },
    {
      item: "ethics",
      explanation: "(Recycled) Moral principles that govern behavior.",
      example: "The ethics of gene editing is a deeply divisive topic.",
    },
    {
      item: "existential risk",
      explanation:
        "A hypothetical future event that could cause human extinction or otherwise permanently and drastically curtail humanity's potential.",
      example:
        "Some philosophers argue that uncontrolled superintelligent AI poses an existential risk.",
    },
    {
      item: "systemic bias",
      explanation:
        "(Recycled) Bias that is inherent in a system, leading to unfair outcomes.",
      example:
        "Even with good intentions, AI can perpetuate systemic bias if trained on historical data.",
    },
  ],
  scenario:
    "Participate in a futurist roundtable. The topic: 'Of AI, quantum computing, and biotechnology, which will have the most profound impact on humanity in the next 50 years?' Prepare a 1-minute argument for one of them.",
  speaking:
    "Debate the ethical implications of a hypothetical scenario: An AI has been developed that can predict crimes with 99% accuracy. Should it be used by law enforcement?",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [],
    didYouKnow: "Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies. thought experiment (Recycled) An imaginary scenario used to explore the implications of a theory. The 'Trolley Problem' is a famous thought experiment in AI ethics.",
};
