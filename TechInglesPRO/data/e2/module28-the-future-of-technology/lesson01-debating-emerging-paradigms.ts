import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "Debating Emerging Paradigms",
    grammar: {
        title: "Speculative & Abstract Language",
        explanation: "When discussing future or emerging technologies, you need to use language that is speculative and abstract. This involves using advanced modal verbs, hypothetical structures (including chain conditionals), and abstract nouns.\n\n- **Advanced Modals**: 'This **might conceivably** lead to...', 'One **could argue that**...'\n- **Hypotheticals**: 'Supposing that we achieve [X], what would be the implications?' / 'If we can solve [Y], then we might unlock [Z], which in turn could lead to...'\n- **Abstract Nouns**: 'The **implications**, **ramifications**, **potentialities** of this technology are vast.'",
        examples: [
            "**One could make the case that** quantum computing will render current encryption obsolete.",
            "**Assuming for a moment that** general AI is achieved, what ethical frameworks would we need?",
            "The **potential ramifications** of decentralized identity are not yet fully understood."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Which phrase is best for introducing a speculative argument?",
            options: ["It is a fact that...", "The result was...", "One could argue that..."],
            answer: "One could argue that..."
        }
    },
    vocabulary: [
        { item: "paradigm shift", explanation: "(Recycled) A fundamental change in approach or underlying assumptions.", example: "The move from centralized mainframes to personal computers was a paradigm shift." },
        { item: "nascent", explanation: "Just coming into existence and beginning to display signs of future potential.", example: "The field of generative AI is still in its nascent stages." },
        { item: "trajectory", explanation: "The path that a developing technology is expected to follow.", example: "What is the long-term trajectory for this technology?" },
        { item: "implication", explanation: "A likely consequence of something.", example: "We need to consider the societal implications of our work." },
        { item: "disruptive", explanation: "(Recycled) Causing a radical change in an industry or market.", example: "This is not just an incremental improvement; it's a truly disruptive technology." },
        { item: "foresight analysis", explanation: "The practice of systematically exploring future possibilities to inform present-day decisions.", example: "Our strategy is informed by rigorous foresight analysis." },
        { item: "high-impact innovation", explanation: "An innovation that has a significant and transformative effect on a market or society.", example: "We are focused on funding high-impact innovations." },
        { item: "boundary conditions", explanation: "The set of constraints and assumptions within which a theory or model is valid.", example: "Any prediction is only valid within certain boundary conditions." },
        { item: "Could you repeat your point about the S-curve?", explanation: "Pide que repitan una parte de un análisis de tendencias.", example: "Could you repeat your point about the S-curve of adoption?" },
        { item: "Could you spell 'nascent'?", explanation: "Pide que deletreen un término avanzado y poco común.", example: "Could you spell 'nascent'?" },
        { item: "What are the 'ramifications' of this technology?", explanation: "Pide una aclaración del significado de una palabra en un contexto específico.", example: "You mentioned 'ramifications'. What are the potential ramifications of this technology?" }
    ],
    scenario: "You are on a panel discussion with other tech leaders about the future of the internet. Argue for or against the idea that Web3/blockchain will be the next major paradigm shift.",
    speaking: "One could argue that the current AI boom is not just another tech trend, but a genuine paradigm shift comparable to the invention of the internet itself. Supposing that is true, the implications for every industry are profound.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "usher in", explanation: "To mark the start of something new.", example: "Will this technology usher in a new era of computing?" },
    ],
    compoundWords: [
        { item: "S-curve", explanation: "A pattern of growth in which a new technology is slowly adopted, then experiences rapid growth, and finally matures.", example: "Many technologies follow a classic S-curve of adoption." },
        { item: "tipping point", explanation: "The point at which a series of small changes becomes significant enough to cause a larger, more important change.", example: "We may be at a tipping point for the widespread adoption of AI." }
    ],
    didYouKnow: "Many technologies follow a classic 'S-curve' of adoption: a slow start (innovators), followed by rapid growth (early adopters/majority), and finally a plateau as the market becomes saturated (late majority/laggards). Identifying where a technology is on its S-curve is key to predicting its future trajectory.",
    functionalChunks: {
        title: "Functional Chunks: Communicated Metacognition (Thinking Out Loud)",
        chunks: [
            { chunk: "Let me think for a moment...", usage: "To signal you are processing a complex question." },
            { chunk: "My initial thought is..., but if I reflect further...", usage: "To show your thought process and evolution of an idea." },
            { chunk: "I'm trying to reconcile two conflicting ideas here. On one hand..., on the other...", usage: "To articulate and structure your own internal debate." },
            { chunk: "This is a complex issue, so let me try to structure my thoughts.", usage: "To organize your response in real-time." }
        ]
    }
};