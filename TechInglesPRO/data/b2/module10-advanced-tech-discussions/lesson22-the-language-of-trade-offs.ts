import { Lesson } from '../../../../types';

export const lesson22: Lesson = {
    title: "The Language of Trade-offs",
    grammar: {
        title: "Expressing Compromise and Consequence",
        explanation: "To effectively discuss trade-offs, use comparative language and conditional sentences. This helps you weigh options and explain the consequences of a decision.\n\n- **Comparatives**: '[Option A] is **faster**, but [Option B] is **more stable**.'\n- **Conditionals (Type 1)**: 'If we **prioritize** [X], we **will sacrifice** [Y].'\n- **Key Phrases**: 'The trade-off is between...', 'We have to weigh up...'",
        examples: [
            "If we choose the newer framework, our development **will be faster**, but we **will face** more bugs.",
            "This approach is **less complex** to implement, but it is also **less scalable** in the long term.",
            "The main trade-off is between **short-term speed** and **long-term maintainability**."
        ],
        commonMistakes: [
            {
                incorrect: "If we will prioritize speed, we will sacrifice stability.",
                correct: "If we prioritize speed, we will sacrifice stability.",
                explanation: "In a first conditional sentence, the 'if' clause uses the Present Simple ('prioritize'), not 'will'."
            },
            {
                incorrect: "The trade-off is between fast and stable.",
                correct: "The trade-off is between speed and stability.",
                explanation: "When using the 'trade-off between X and Y' structure, X and Y should be nouns (speed, stability) rather than adjectives (fast, stable)."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "This approach is ___ complex to implement, but it is also ___ scalable.",
            options: ["less/less", "more/more", "lesser/lesser"],
            answer: "less/less"
        }
    },
    vocabulary: [
        { item: "trade-off", explanation: "A situation that involves losing one quality or aspect of something in return for gaining another quality or aspect.", example: "There's a trade-off between security and performance.", pronunciation: "/ˈtreɪdɒf/" },
        { item: "compromise", explanation: "An agreement or a settlement of a dispute that is reached by each side making concessions.", example: "We need to find a compromise that satisfies both the product and engineering teams.", pronunciation: "/ˈkɒmprəmaɪz/" },
        { item: "pros and cons", explanation: "The advantages and disadvantages of something.", example: "Let's list the pros and cons before making a decision.", pronunciation: "/ˌproʊz ənd ˈkɒnz/" },
        { item: "upside / downside", explanation: "The positive (upside) and negative (downside) aspects of a situation.", example: "The upside is better performance; the downside is higher complexity.", pronunciation: "/ˈʌpsaɪd/ /ˈdaʊnsaɪd/" },
        { item: "sacrifice", explanation: "To give up something that is valuable to you in order to help another person or achieve a goal.", example: "Are we willing to sacrifice readability for a small performance gain?", pronunciation: "/ˈsækrɪfaɪs/" },
        { item: "prioritize", explanation: "To decide which of a group of things are the most important so that you can deal with them first.", example: "We must prioritize stability over new features in this release.", pronunciation: "/praɪˈɒrɪtaɪz/" },
        { item: "balance", explanation: "A situation in which different elements are equal or in the correct proportions.", example: "It's a difficult balance between innovation and stability.", pronunciation: "/ˈbæləns/" }
    ],
    scenario: "Your team is debating whether to use a new, cutting-edge JavaScript framework or an older, more stable one. Discuss the trade-offs with your team, focusing on the pros and cons of each choice.",
    speaking: "Argue for one of the frameworks. 'From my perspective, the new framework is the better choice. I understand the upside is better performance, but the downside is the learning curve. It's a trade-off we have to weigh up, but I believe the long-term benefits are worth it.'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "weigh up", explanation: "To think carefully about the advantages and disadvantages of a situation before making a decision.", example: "We need to weigh up the costs and benefits of this migration." },
        { item: "give up", explanation: "To stop having or doing something.", example: "We might have to give up some of the 'nice-to-have' features to meet the deadline." }
    ],
    compoundWords: [
        { item: "cost-benefit analysis", explanation: "A process by which business decisions are analyzed. The benefits are summed and then the costs associated are subtracted.", example: "A proper cost-benefit analysis will help us make the right decision." },
        { item: "long-term vs. short-term", explanation: "A common framework for analyzing trade-offs, comparing immediate gains with future consequences.", example: "This is a classic long-term vs. short-term trade-off." }
    ],
    didYouKnow: "The CAP Theorem in distributed systems is a famous technical trade-off. It states that it is impossible for a distributed data store to simultaneously provide more than two out of the following three guarantees: Consistency, Availability, and Partition tolerance. You are forced to make a compromise and choose which two are most important for your system.",
    functionalChunks: {
        title: "Functional Chunks: Discussing Trade-offs",
        chunks: [
            { chunk: "The main trade-off here is between [X] and [Y].", usage: "To clearly state the core conflict." },
            { chunk: "On one hand, [option A] gives us... However, on the other hand, it means...", usage: "To structure a comparison of pros and cons." },
            { chunk: "We have to weigh the pros and cons of each approach.", usage: "To propose a structured analysis." },
            { chunk: "It's a balancing act between [speed] and [reliability].", usage: "To describe the challenge of finding a compromise." },
            { chunk: "What are we willing to sacrifice to gain [benefit]?", usage: "To frame the decision in terms of what must be given up." }
        ]
    },
    readingActivity: {
        title: "Reading: A Technical Trade-off",
        text: "Manager: 'So, should we build this feature quickly or should we build it perfectly?'\n\nSenior Dev: 'That's the main trade-off. Option A is **faster** to implement, so we can meet the deadline. The downside is that the code will be **less maintainable**.'\n\nJunior Dev: 'What about Option B?'\n\nSenior Dev: 'Option B is the 'perfect' solution. It's **more scalable** and **more robust**. However, if we **choose** Option B, we **will miss** the deadline. We need to prioritize. Are we willing to sacrifice long-term quality for short-term speed?'",
        comprehensionQuestions: [
            { question: "What is the main trade-off the team is discussing?", answer: "The trade-off between short-term speed and long-term quality/maintainability." },
            { question: "What will happen if the team chooses Option B?", answer: "They will miss the deadline." }
        ]
    }
};