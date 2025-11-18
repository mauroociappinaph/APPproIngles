import { Lesson } from '@/types';

export const lesson02: Lesson = {
    title: "Technology's Unintended Consequences",
    grammar: {
        title: "Language of Causality & Complex Systems",
        explanation: "Discussing unintended consequences requires nuanced language to describe complex causal relationships without oversimplifying.\n\n- **Causal Chains**: 'A led to B, which in turn gave rise to C.'\n- **Feedback Loops**: 'This created a positive feedback loop, amplifying the initial effect.'\n- **Second-Order Effects**: 'The immediate benefit was X, but the unforeseen second-order effect was Y.'\n- **Counterfactuals**: 'Had we considered [X], we might have averted [Y].'",
        examples: [
            "The introduction of the 'like' button was intended to promote positivity, but an **unforeseen second-order effect** was its impact on mental health.",
            "This feature created a **negative feedback loop** that discouraged user participation over time.",
            "**Had the creators anticipated** its potential for misuse, they might have designed it differently."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "An indirect, unforeseen result of an action is called a ___.",
            options: ["first-order effect", "second-order effect", "direct cause"],
            answer: "second-order effect"
        }
    },
    vocabulary: [
        { item: "unintended consequences", explanation: "Outcomes of a purposeful action that are not intended or foreseen.", example: "We must be mindful of the unintended consequences of our creations." },
        { item: "second-order effect", explanation: "The consequence of a consequence; an indirect result of an action.", example: "The first-order effect is increased efficiency, but the second-order effect might be job displacement." },
        { item: "feedback loop", explanation: "A situation where part of the output of a system is used for new input, which can be positive (amplifying) or negative (stabilizing).", example: "Social media algorithms can create powerful feedback loops." },
        { item: "externality", explanation: "A side effect of an activity that affects other parties without this being reflected in the cost of the goods or services involved.", example: "Pollution is a negative externality of industrial production." },
        { item: "agency", explanation: "The capacity of an actor to act in a given environment. The philosophical question is whether an AI can have agency.", example: "Does an algorithm have agency, or is it merely a tool executing human instructions?" },
        { item: "tech determinism", explanation: "The theory that a society's technology determines its social structure and cultural values.", example: "The idea that social media inevitably leads to political polarization is a form of tech determinism." },
        { item: "societal impact", explanation: "(Recycled) The effect an action has on the wider community. Here, it's discussed with a focus on long-term, unforeseen consequences.", example: "What is the long-term societal impact of automating creative work?" },
        { item: "Could you repeat the example of a second-order effect?", explanation: "Pide que aclaren un ejemplo de causalidad compleja.", example: "Could you repeat the example of a second-order effect? I want to make sure I understand the concept." },
        { item: "Could you spell 'externality'?", explanation: "Pide que deletreen un término de economía/sociología.", example: "Could you spell 'externality'?" },
        { item: "What is a 'moral hazard'?", explanation: "Pide la definición de un concepto ético/económico.", example: "I'm not familiar with that term. What is a 'moral hazard'?" }
    ],
    scenario: "Debate the statement: 'Technologists have a moral responsibility for the second-order effects of their creations, even if they are unforeseeable.'",
    speaking: "While the immediate goal was to connect people, an unintended consequence was the creation of echo chambers. This has led to a feedback loop that amplifies misinformation, a significant negative societal impact that the original designers probably didn't foresee.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "give rise to", explanation: "To cause something to happen or exist.", example: "The widespread adoption of the smartphone gave rise to the app economy." },
    ],
    compoundWords: [
        { item: "moral hazard", explanation: "A situation where one party gets involved in a risky event knowing that it is protected against the risk and the other party will incur the cost.", example: "Does platform immunity create a moral hazard for social media companies?" },
        { item: "precautionary principle", explanation: "The principle that the introduction of a new product or process whose ultimate effects are disputed or unknown should be resisted.", example: "Some argue we should apply the precautionary principle to the development of artificial general intelligence." }
    ],
    didYouKnow: "A relevant concept is 'Goodhart's Law', often summarized as: 'When a measure becomes a target, it ceases to be a good measure.' For example, if a developer's performance is measured by 'lines of code written', they may write a lot of useless code just to meet the target. This is a classic unintended consequence of a poorly chosen metric."
};
