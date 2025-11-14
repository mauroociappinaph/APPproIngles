import { Lesson } from '../../../../types';

export const lesson05: Lesson = {
    title: "Circular Economy & Tech Recycling",
    grammar: {
        title: "Reporting Impact & Process Improvement",
        explanation: "Use comparative data and process-oriented language to argue for circular economy models. Use passive voice for processes and active voice for impact.",
        examples: [
            "By upcycling e-waste, we **reduced** the need for raw materials by 60%.",
            "The new recycling process **is more efficient** and **less costly** than the previous method.",
            "The entire lifecycle of the product **is designed** for disassembly and reuse."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The new recycling process is ___ and ___ than the previous method.",
            options: ["more efficient / less costly", "efficienter / costlier", "more efficient / more costly"],
            answer: "more efficient / less costly"
        }
    },
    vocabulary: [
        { item: "upcycle", explanation: "To reuse discarded material in such a way as to create a product of higher quality or value than the original.", example: "We upcycle old circuit boards into jewelry." },
        { item: "circular economy", explanation: "(Recycled) An economic system aimed at eliminating waste and promoting the continual use of resources.", example: "A circular economy is a more sustainable model for the tech industry." },
        { item: "lifecycle", explanation: "The series of stages in the life of a product, from design and manufacturing to use and disposal.", example: "We need to consider the entire product lifecycle." },
        { item: "recycling tech", explanation: "Technology used to recover and reprocess waste materials for use in new products.", example: "Our company is investing in advanced recycling tech for lithium-ion batteries." },
        { item: "impact report", explanation: "A document that reports on the social and environmental impact of a company or project.", example: "The annual impact report shows our progress towards sustainability goals." }
    ],
    scenario: "You are pitching to an impact investment board. Present a case study of a successful circular economy initiative in the tech sector, using comparative data to show its global impact.",
    speaking: "Present a brief argument for why 'upcycling' electronic waste is a more sustainable and profitable model than traditional recycling. Use comparative data.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "e-waste (electronic waste)", explanation: "Discarded electronic devices.", example: "E-waste is one of the fastest-growing waste streams in the world." },
        { item: "closed loop", explanation: "(Recycled) A system where waste from one process becomes the input for another.", example: "Our goal is to create a closed-loop system for all our products." }
    ],
    didYouKnow: "The concept of a 'circular economy' is inspired by natural ecosystems, where there is no such thing as 'waste'. For example, a fallen leaf in a forest decomposes and becomes nutrients for new growth.",
};