import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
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
    readingActivity: {
      title: "Reading: Project Timeline Report",
      text: "To: Stakeholders\nFrom: Project Manager\nSubject: Project Phoenix - Q3 Timeline\n\nThis document outlines the projected timeline for Q3.\n\n*   By the end of July, the initial design **will have been finished**.\n*   Prior to the end of August, the backend development **will have been completed**.\n*   By September 30th, all key deliverables **will have been submitted** for final review.\n\nBy the time of our next quarterly meeting, the first phase of the project **will have been successfully concluded**.",
      comprehensionQuestions: [
        { question: "What will have been completed by the end of July?", answer: "The initial design." },
        { question: "What will happen before the end of August?", answer: "The backend development will have been completed." }
      ]
    },
    functionalChunks: {
        title: "Functional Chunks: Reporting Future Completions",
        chunks: [
            { chunk: "By the end of [Q4/next month], [X] will have been completed.", usage: "To state a future deadline for a major task." },
            { chunk: "Prior to the release, all tests will have been run.", usage: "To describe a prerequisite action that will be finished." },
            { chunk: "According to the plan, the system will have been fully integrated by then.", usage: "To refer to the project plan and report on a future milestone." },
        ]
    }
};