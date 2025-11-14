import { Lesson } from '../../../../types';

export const lesson05: Lesson = {
    title: "Strategic Hypotheticals & Decision Analysis",
    grammar: {
        title: "Complex Mixed Conditionals",
        explanation: "Mixed conditionals combine different conditional types to link past events with present results, or past hypotheticals with present realities. This is advanced grammar for strategic analysis.\n\n- **Past > Present**: If + Past Perfect, ... would + verb. 'If we **had invested** in that technology, we **would be** the market leader now.'\n- **Present > Past**: If + Past Simple, ... would have + p.p. 'If I **were** a better negotiator, I **would have gotten** a better deal.'",
        examples: [
            "If we **hadn't accumulated** so much technical debt, we **would be able to** ship features faster now.",
            "If the company **had a better** remote work policy, we **would not have lost** so many good engineers last year."
        ],
        commonMistakes: [
            {
                incorrect: "If we didn't accumulate so much technical debt, we would be able to ship faster.",
                correct: "If we hadn't accumulated so much technical debt, we would be able to ship features faster now.",
                explanation: "To talk about a hypothetical past action ('accumulated') with a hypothetical present result ('would be able'), you need a mixed conditional with the Past Perfect in the 'if' clause."
            },
            {
                incorrect: "If the company had a better policy, we wouldn't lost so many engineers.",
                correct: "If the company had a better policy, we wouldn't have lost so many engineers last year.",
                explanation: "To talk about a hypothetical present condition ('had a better policy') with a hypothetical past result ('lost'), the result clause needs 'would have' + past participle."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "If we ___ so much technical debt, we would be able to ship features faster now.",
            options: ["didn't accumulate", "hadn't accumulated", "wouldn't accumulate"],
            answer: "hadn't accumulated"
        }
    },
    vocabulary: [
        { item: "due diligence", explanation: "An investigation of a business or person prior to signing a contract.", example: "We are conducting due diligence on the acquisition target." },
        { item: "lean approach", explanation: "A methodology that focuses on minimizing waste and maximizing value, originating from manufacturing.", example: "A lean approach helps us iterate and learn faster." },
        { item: "acquisition", explanation: "The buying of one company by another.", example: "The acquisition of the startup will accelerate our product roadmap." },
        { item: "strategic decision", explanation: "A decision that affects the long-term direction of the company.", example: "Choosing our cloud provider was a major strategic decision." },
    ],
    scenario: "You are a senior leader in a retrospective meeting, analyzing a project that failed. Use mixed conditionals to explain how past decisions are affecting the company's current situation.",
    speaking: "If we had adopted a microservices architecture five years ago, we would be much more agile today. The monolith is slowing us down.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [
        { item: "long-term vision", explanation: "The company's goals for the distant future.", example: "This decision does not align with our long-term vision." },
        { item: "opportunity cost", explanation: "(Recycled) The loss of potential gain from other alternatives when one alternative is chosen.", example: "The opportunity cost of maintaining this legacy system is immense." }
    ],
    didYouKnow: "The concept of a 'lean' approach comes from the Toyota Production System. Its core principles are eliminating waste ('muda'), creating a smooth workflow, and continuous improvement ('kaizen'). These ideas were adapted for software development in the 'Lean Startup' methodology.",
    readingActivity: {
        title: "Reading: A Strategic Analysis",
        text: "Looking back at the 'Titan' project, it's clear where we went wrong. If we **had done** proper due diligence on the third-party provider, we **wouldn't be dealing** with this integration mess now. The opportunity cost is huge.\n\nFurthermore, if our company **had a clearer** long-term vision back then, we **would not have started** this project in the first place, as it doesn't align with our current strategy. This situation highlights the need for better strategic decision-making.",
        comprehensionQuestions: [
            { question: "What past action would have prevented the current 'integration mess'?", answer: "Doing proper due diligence on the third-party provider." },
            { question: "What past result would a clearer long-term vision have caused?", answer: "The company would not have started the 'Titan' project." }
        ]
    }
};