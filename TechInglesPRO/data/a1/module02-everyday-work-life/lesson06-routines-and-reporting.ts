import { Lesson } from '../../../types';

export const lesson06: Lesson = {
    title: "IT Routines & Reporting",
    grammar: {
        title: "Simple Present & Simple Past for Stand-ups",
        explanation: "In daily stand-ups, you use two main tenses:\n\n- **Simple Past**: to report what you completed ('Yesterday, I **fixed** the bug.').\n- **Simple Present**: to state your plan for today ('Today, I **work** on...').",
        examples: [
            "Yesterday, I **worked** on the login page.",
            "Today, I **work** on the user profile."
        ],
        commonMistakes: [],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Placeholder",
            options: [],
            answer: ""
        }
    },
    vocabulary: [
        { item: "meeting", explanation: "(Recycled) An event to discuss topics.", example: "The daily stand-up is a short meeting." },
        { item: "deploy", explanation: "(Recycled) To put software into production.", example: "We deployed the new version last Friday." }
    ],
    scenario: "Participate in a 'daily standup' or give a weekly progress report ('planning' or 'weekly reporting').",
    speaking: "Yesterday I fixed the bug on the homepage. Today I work on the new user profile feature. I have no blockers.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [],
    didYouKnow: "The 'daily stand-up' meeting comes from agile methodologies like Scrum. The idea of standing up is to keep the meeting short and focused—if people are standing, they are less likely to get too comfortable and talk for a long time!"
};
