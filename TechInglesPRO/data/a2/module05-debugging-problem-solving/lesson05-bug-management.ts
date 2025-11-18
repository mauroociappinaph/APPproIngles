import { Lesson } from '../../../types';

export const lesson05: Lesson = {
    title: "Bug Management & Triage",
    grammar: {
        title: "Comparatives (more important, higher)",
        explanation: "We use comparatives to compare the urgency or impact of different bugs. For short adjectives, add '-er' (e.g., higher). For long adjectives, use 'more' (e.g., more important).",
        examples: [
            "A critical bug is **more urgent than** a minor one.",
            "P0 is a **higher** priority than P2.",
            "This regression is **more serious** than the last one."
        ],
        commonMistakes: [
            {
                incorrect: "This bug is more high priority.",
                correct: "This bug has a higher priority.",
                explanation: "While 'high priority' is a compound adjective, it's more natural to say 'has a higher priority' or is 'a higher priority' when comparing."
            },
            {
                incorrect: "This bug is seriouser than the other one.",
                correct: "This bug is more serious than the other one.",
                explanation: "For longer adjectives with two or more syllables (like 'serious'), use 'more' to form the comparative, not '-er'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "A critical bug is ___ a minor one.",
            options: ["more urgent than", "urgenter than", "more urgent that"],
            answer: "more urgent than"
        }
    },
    vocabulary: [
        { item: "severity", explanation: "The impact of a bug on the system (e.g., critical, major, minor).", example: "What's the severity of this issue?" },
        { item: "priority", explanation: "The urgency with which a bug should be fixed (e.g., P0, P1, P2).", example: "We need to set the priority for this ticket." },
        { item: "critical / major / minor", explanation: "Levels of severity. 'Critical' blocks main functionality, 'major' is a serious problem, and 'minor' is a small or cosmetic issue.", example: "The app crashes, so it's a critical bug." },
        { item: "P0-P3", explanation: "Levels of priority. P0 is the highest (must be fixed now), and P3 is the lowest.", example: "This is a P0 bug; we need an immediate hotfix." },
        { item: "triage", explanation: "(From medicine) The process of evaluating, prioritizing, and assigning new bugs to the correct team.", example: "We have a bug triage meeting every morning.", pronunciation: "/ˈtriːɑːʒ/" },
        { item: "regression", explanation: "A bug in a feature that used to work correctly, often introduced by a recent code change.", example: "The last deployment introduced a regression in the login feature.", pronunciation: "/rɪˈɡreʃn/" },
        { item: "firefighting", explanation: "(Metaphor) The practice of dealing with problems as they arise rather than planning to avoid them; reacting to urgent issues.", example: "I spent all morning firefighting a production issue.", pronunciation: "/ˈfaɪərˌfaɪtɪŋ/" },
        { item: "workaround", explanation: "(Recycled) A temporary solution to a problem.", example: "Is there a workaround for this regression bug?" },
    ],
    scenario: "You are in a 'triage' meeting. Explain why a new bug should be considered high priority.",
    speaking: "This bug is critical because users can't complete a purchase. I think it should be a P0 priority.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "deal with", explanation: "To handle or resolve a problem.", example: "We need to deal with these critical bugs first." },
        { item: "assign to", explanation: "To give responsibility for a task to someone.", example: "Let's assign this ticket to the backend team." }
    ],
    compoundWords: [
        { item: "bug tracker", explanation: "The software used to manage and track the status of bugs (e.g., Jira, Trello).", example: "Please, create a ticket in the bug tracker." },
        { item: "hotfix", explanation: "(Recycled) An urgent fix deployed to production.", example: "A regression this critical requires a hotfix." }
    ],
    didYouKnow: "The word 'triage' comes from medical emergency rooms. Doctors must quickly evaluate new patients to decide who has the most urgent problem and needs to be treated first. In software, bug triage is the same idea: deciding which bugs are the most critical and need to be fixed first."
};
