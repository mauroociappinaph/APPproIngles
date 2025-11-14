import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "Product Discovery & Roadmapping",
    grammar: {
        title: "Language of Prioritization & Justification",
        explanation: "To discuss product roadmaps, use comparatives to weigh options and persuasive language to justify priorities.\n\n- **Comparatives**: '[Feature A] will have a **higher impact** than [Feature B].'\n- **Justification**: 'We should prioritize this **because** it aligns with our main OKR.'\n- **Effort vs. Impact**: 'This is a **low-effort, high-impact** feature.'",
        examples: [
            "I believe this feature is **more important** for user retention.",
            "The effort for this task is **lower**, so we can deliver it faster.",
            "This is the **highest priority** item in the product backlog."
        ],
        commonMistakes: [
            {
                incorrect: "This feature has a more high impact.",
                correct: "This feature has a higher impact.",
                explanation: "For short adjectives like 'high', the comparative is formed with '-er' (higher)."
            },
            {
                incorrect: "This is a low effort, high impact feature.",
                correct: "This is a low-effort, high-impact feature.",
                explanation: "When a phrase like 'low effort' is used as an adjective before a noun, it should be hyphenated."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "I believe this feature is ___ for user retention.",
            options: ["important", "more important", "most important"],
            answer: "more important"
        }
    },
    vocabulary: [
        { item: "product discovery", explanation: "The process of understanding customer needs to decide what product to build.", example: "The product discovery phase involves a lot of user research." },
        { item: "roadmap", explanation: "A high-level, strategic plan that shows how a product will evolve over time.", example: "The roadmap for the next two quarters is now finalized." },
        { item: "impact", explanation: "The effect a new feature will have on users or business goals.", example: "What is the expected impact of this change?" },
        { item: "effort", explanation: "The amount of work required to build a feature.", example: "We need to estimate the effort for each user story." },
        { item: "prioritization", explanation: "The process of deciding the order in which to do tasks.", example: "Prioritization is a key skill for a Product Manager." },
        { item: "opportunity", explanation: "A chance to do something, like solve a user problem or enter a new market.", example: "This is a big opportunity to improve our user experience." },
        { item: "initiative", explanation: "A new project or plan to achieve a specific goal.", example: "The new security initiative is our top priority." },
    ],
    scenario: "You are in a product discovery meeting. You are helping the Product Manager prioritize ideas for the next quarter's roadmap by discussing the 'impact vs. effort' of each idea.",
    speaking: "I think we should prioritize the 'Export to PDF' feature. It's a low-effort task, but it will have a high impact for our enterprise users. It's a quick win.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "weigh up", explanation: "To consider the good and bad aspects of something in order to make a decision.", example: "We need to weigh up the potential impact against the development effort." },
    ],
    compoundWords: [
        { item: "quick win", explanation: "An improvement that is easy to implement and has a high, visible impact.", example: "Fixing that UI bug is a quick win that will make a lot of users happy." },
        { item: "product vision", explanation: "The overarching, long-term goal for a product.", example: "Every feature on the roadmap should align with the product vision." }
    ],
    didYouKnow: "A common prioritization framework used in product discovery is RICE: Reach (how many people will this impact?), Impact (how much will this impact each person?), Confidence (how confident are we in our estimates?), and Effort (how much time will it take?). This helps teams make data-informed decisions about what to build next.",
    readingActivity: {
      title: "Reading: Prioritization Meeting Notes",
      text: "In today's product discovery meeting, we discussed three potential initiatives for the next roadmap.\n\n1.  **Redesign Homepage**: This is a **high-effort** task, but it will have a very **high impact** on our brand perception.\n2.  **Add Dark Mode**: This is a **low-effort**, **medium-impact** feature. It's a 'quick win'.\n3.  **Refactor Database**: This has **low direct user impact**, but it's a **high-effort** task that is important for long-term stability.\n\nThe team agreed that the Homepage Redesign is the **highest priority**, because it aligns with our goal to attract new users.",
      comprehensionQuestions: [
        { question: "Which initiative is described as a 'quick win'?", answer: "Adding Dark Mode." },
        { question: "Why was the Homepage Redesign chosen as the highest priority?", answer: "Because it aligns with the goal of attracting new users." }
      ]
    }
};
