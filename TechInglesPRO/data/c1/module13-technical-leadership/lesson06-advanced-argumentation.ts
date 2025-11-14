import { Lesson } from '../../../../types';

export const lesson06: Lesson = {
    title: "Advanced Argumentation & Emphasis",
    grammar: {
        title: "Inversions, Cleft Sentences & Emphasis",
        explanation: "To make your arguments more forceful and sophisticated, use advanced structures for emphasis.\n\n- **Cleft Sentences**: To focus on one part of a sentence. 'The team needs innovation.' -> '**What the team needs is** innovation.' / '**It's innovation that** the team needs.'\n- **Inversion**: To add formal emphasis. 'We had never seen such a security breach.' -> '**Never had we seen** such a security breach.'\n- **Introductory 'It'**: To delay and emphasize a point. '**It was only after** the deployment that the bug appeared.'",
        examples: [
            "**What we need to focus on is** improving the user experience.",
            "**It's the performance, not the features, that** is our main problem.",
            "**Not only did we** fix the bug, **but we also** improved the performance.",
            "**It was our failure to test properly that** caused the outage."
        ],
        commonMistakes: [
            {
                incorrect: "Not only we fixed the bug, but we also improved performance.",
                correct: "Not only did we fix the bug, but we also improved the performance.",
                explanation: "When a sentence starts with 'Not only', you must use inversion: the auxiliary verb ('did') comes before the subject ('we')."
            },
            {
                incorrect: "It is the performance that it is our main problem.",
                correct: "It's the performance that is our main problem.",
                explanation: "In a cleft sentence starting with 'It is...', the relative clause starting with 'that' should not contain a repeated subject ('it')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ our failure to test properly that caused the outage.",
            options: ["It was", "What was", "That was"],
            answer: "It was"
        }
    },
    vocabulary: [
        { item: "stakeholder", explanation: "(Recycled) A person with an interest or concern in something, especially a business.", example: "It's the stakeholders who need to be convinced." },
        { item: "deliverable", explanation: "(Recycled) A tangible product or result that must be delivered.", example: "What we need to define are the key deliverables." },
        { item: "paradigm shift", explanation: "(Recycled) A fundamental change in approach.", example: "It is a paradigm shift that we are witnessing." },
        { item: "cross-functional", explanation: "(Recycled) Involving people from different functional areas.", example: "What we need is a cross-functional team." },
    ],
    scenario: "You are in a high-stakes strategy meeting. Another leader has just presented a plan you disagree with. Formulate a counter-argument using a cleft sentence or an inversion to emphasize your main point.",
    speaking: "The problem isn't that we lack talent. What we lack is a clear vision. It is this lack of vision that is causing the team to lose motivation.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [],
    didYouKnow: "Cleft sentences are extremely common in spoken English for adding emphasis, but they can sound overly dramatic if used too much in formal writing. They are perfect for presentations and debates.",
    readingActivity: {
        title: "Reading: A Formal Debate",
        text: "Speaker A: 'Our priority must be to ship new features as fast as possible.'\n\nSpeaker B: 'I disagree. **It's the stability of our platform that** we must prioritize. **Never have we** been in a stronger market position, and we risk losing that trust if we ship buggy code.'\n\nSpeaker A: 'But our competitors are moving faster.'\n\nSpeaker B: '**What our competitors do is** less important than what our users need. And **what our users need is** a reliable product. **Not only will a focus on quality** retain our current users, **but it will also** attract new ones who are tired of buggy software.'",
        comprehensionQuestions: [
            { question: "What cleft sentence does Speaker B use to state their main priority?", answer: "'It's the stability of our platform that we must prioritize.'" },
            { question: "What inversion does Speaker B use to add emphasis to their point about the market?", answer: "'Never have we been in a stronger market position...'" }
        ]
    }
};