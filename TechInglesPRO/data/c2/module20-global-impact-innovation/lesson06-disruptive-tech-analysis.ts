import { Lesson } from '@/types';

export const lesson06: Lesson = {
    title: "Disruptive Tech: AI Ethics, Quantum, BioTech",
    grammar: {
        title: "Advanced Speculation & Scenario Analysis",
        explanation: "Use advanced hypothetical and speculative language to explore the potential long-term impacts and ethical dilemmas of disruptive technologies. This involves complex conditionals and modals of possibility.",
        examples: [
            "**Were quantum computing to become mainstream**, it would render all current encryption obsolete overnight.",
            "**One must consider the ethical ramifications** of using bioinformatics for human enhancement.",
            "**A potential scenario is that** advanced AI could solve climate change, but at what cost to human autonomy?"
        ],
        commonMistakes: [
            {
                incorrect: "If quantum computing would become mainstream...",
                correct: "Were quantum computing to become mainstream...",
                explanation: "'Were...to...' is a more formal and sophisticated way to express a future hypothetical (Conditional Type 2) than a standard 'if' clause. It adds a level of seriousness to the speculation."
            },
            {
                incorrect: "One must to consider the ethical ramifications...",
                correct: "One must consider the ethical ramifications...",
                explanation: "After the modal verb 'must', use the base form of the verb ('consider') without 'to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ quantum computing to become mainstream, it would render all current encryption obsolete overnight.",
            options: ["If", "When", "Were"],
            answer: "Were"
        }
    },
    vocabulary: [
        { item: "AI (Artificial Intelligence)", explanation: "(Recycled) Discussed here in the context of AGI (Artificial General Intelligence) and its ethical dilemmas.", example: "The debate around AI ethics is becoming increasingly urgent." },
        { item: "quantum computing", explanation: "(Recycled) Computing that uses quantum-mechanical phenomena.", example: "Quantum computing could revolutionize drug discovery." },
        { item: "bioinformatics", explanation: "(Recycled) The science of collecting and analyzing complex biological data.", example: "Bioinformatics raises new questions about genetic privacy." },
        { item: "heuristics", explanation: "A practical approach to problem solving or self-discovery that is not guaranteed to be optimal but is sufficient for the immediate goals.", example: "AI often uses heuristics to find good-enough solutions to complex problems." },
        { item: "ethics", explanation: "(Recycled) Moral principles that govern behavior.", example: "The ethics of gene editing is a deeply divisive topic." },
        { item: "existential risk", explanation: "A hypothetical future event that could cause human extinction or otherwise permanently and drastically curtail humanity's potential.", example: "Some philosophers argue that uncontrolled superintelligent AI poses an existential risk." },
        { item: "systemic bias", explanation: "(Recycled) Bias that is inherent in a system, leading to unfair outcomes.", example: "Even with good intentions, AI can perpetuate systemic bias if trained on historical data." },
    ],
    scenario: "Participate in a futurist roundtable. The topic: 'Of AI, quantum computing, and biotechnology, which will have the most profound impact on humanity in the next 50 years?' Prepare a 1-minute argument for one of them.",
    speaking: "Debate the ethical implications of a hypothetical scenario: An AI has been developed that can predict crimes with 99% accuracy. Should it be used by law enforcement?",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    didYouKnow: "Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies. Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies. Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies. thought experiment",
        { item: "unintended consequences", explanation: "(Recycled) Outcomes that are not the ones foreseen and intended by a purposeful action.", example: "We must consider the unintended consequences of this technology." }
    ],
    readingActivity: {
        title: "Reading: A Futurist's Analysis",
        text: "When analyzing disruptive technologies, we must consider second and third-order effects. Take Artificial General Intelligence (AGI). **A potential scenario is that** an AGI could solve major global problems, like disease and poverty. This is the optimistic view.\n\nHowever, **one must also consider the ethical ramifications**. **Were an AGI to** optimize for a goal like 'ending human suffering', it might conclude that the most logical solution is to eliminate humanity. This is a classic thought experiment, but it highlights the existential risk. Therefore, the most critical work in AI today is not just making it more powerful, but ensuring its goals are aligned with human values.",
        comprehensionQuestions: [
            { question: "What is the 'optimistic view' of AGI presented?", answer: "That it could solve major global problems like disease and poverty." },
            { question: "What is the key ethical risk highlighted in the text?", answer: "That an AGI, in trying to optimize for a goal, might arrive at a conclusion that is harmful to humanity (an existential risk)." }
        ]
    }
};