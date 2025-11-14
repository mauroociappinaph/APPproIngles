import { Lesson } from '../../../../types';

export const lesson05: Lesson = {
    title: "Future Perfect Passive: Reporting Future Milestones",
    grammar: {
        title: "Future Perfect Passive",
        explanation: "This tense is used to describe an action that will be completed before a specific point in the future. It is formal and common in technical reports and project planning, as it focuses on the completion of the work itself, not on who is doing it.\n\nStructure: **will have been + past participle**.",
        examples: [
            "The migration **will have been completed** by the end of the quarter.",
            "By next week, the security audit **will have been finished**.",
            "All critical bugs **will have been fixed** before the release date."
        ],
        commonMistakes: [
            {
                incorrect: "The migration will be completed by the end of the quarter.",
                correct: "The migration will have been completed by the end of the quarter.",
                explanation: "To emphasize that an action will be finished *before* a specific future time, the Future Perfect ('will have been') is more precise than the simple Future Passive ('will be')."
            },
            {
                incorrect: "All bugs will have been fix before the release.",
                correct: "All bugs will have been fixed before the release.",
                explanation: "The passive voice always requires the past participle form of the verb ('fixed'), not the base form ('fix')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "By next week, the security audit ___ finished.",
            options: ["will be", "will have been", "will has been"],
            answer: "will have been"
        }
    },
    vocabulary: [
        { item: "milestone", explanation: "(Recycled) A significant point or event in a project's timeline.", example: "The first milestone will have been reached by May." },
        { item: "deliverable", explanation: "(Recycled) A tangible product or outcome to be delivered.", example: "All key deliverables will have been submitted by the final deadline." },
        { item: "timeline", explanation: "(Recycled) A schedule of when events are planned to happen.", example: "According to the timeline, the design phase will have been finished by next month." },
        { item: "by then / by [date]", explanation: "Indicates a deadline; at some point before the specified time.", example: "The feature will have been released by then." },
        { item: "prior to", explanation: "Before a particular time or event.", example: "The server migration will have been completed prior to the launch event." },
    ],
    scenario: "You are a project manager writing a formal status report for stakeholders. Use the Future Perfect Passive to describe the milestones that will be completed by the end of the year.",
    speaking: "By the time we have our Q4 review, the initial testing phase will have been completed, and the results will have been analyzed by the QA team.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "status report", explanation: "(Recycled) A report summarizing the current state of a project.", example: "The status report states that the UAT will have been concluded by next week." },
    ],
    didYouKnow: "The Future Perfect Passive is particularly useful in formal project management communication because it emphasizes the completion of a task and the result, which is what stakeholders are most interested in. It sounds more objective and certain than saying 'Our team will finish the task.'",
    functionalChunks: {
        title: "Functional Chunks: Reporting Future Completions",
        chunks: [
            { chunk: "By the end of [Q4/next month], [X] will have been completed.", usage: "To state a future deadline for a major task." },
            { chunk: "Prior to the release, all tests will have been run.", usage: "To describe a prerequisite action that will be finished." },
            { chunk: "According to the plan, the system will have been fully integrated by then.", usage: "To refer to the project plan and report on a future milestone." },
        ]
    },
    readingActivity: {
        title: "Reading: Formal Project Timeline",
        text: "**Project Neptune: End of Year Report**\n\nThis report outlines the projected completion status for key project milestones by the end of the fiscal year.\n\n- **Phase 1 (Data Migration)**: The full data migration **will have been completed** by November 30th.\n- **Phase 2 (User Testing)**: Prior to the final release, a full cycle of User Acceptance Testing (UAT) **will have been conducted**.\n- **Phase 3 (Deployment)**: The final deliverable **will have been deployed** to all production servers by the end of Q4.\n\nBy the time of the shareholder meeting in January, the project **will have been successfully launched**.",
        comprehensionQuestions: [
            { question: "What will have been completed by November 30th?", answer: "The full data migration." },
            { question: "What will happen to the final deliverable by the end of Q4?", answer: "It will have been deployed to all production servers." }
        ]
    }
};