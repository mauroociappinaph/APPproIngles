import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Working on a Project",
    grammar: {
        title: "Present Simple vs. Present Continuous",
        explanation: "Use **Present Simple** for routines and facts ('I check my email every day'). Use **Present Continuous** for actions happening now or in the current period ('I am working on a new feature this week').",
        usage: "This is the core grammar of a daily stand-up meeting. Use Present Continuous for what you are working on *now* or *this week* ('I'm debugging...'). Use Present Simple for your regular duties or company processes ('We deploy on Fridays').",
        examples: ["I **work** from home on Fridays.", "He **is debugging** the code right now.", "She **is learning** Python for the new project."],
        commonMistakes: [
            {
                incorrect: "I work on a new feature this week.",
                correct: "I am working on a new feature this week.",
                explanation: "For temporary actions happening over a current period (like 'this week' or 'this sprint'), use the Present Continuous."
            },
            {
                incorrect: "I am working from home every Friday.",
                correct: "I work from home every Friday.",
                explanation: "For routines or habits (indicated by words like 'every day', 'on Fridays', 'always'), use the Present Simple."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "She ___ Python for the new project.",
            options: ["learns", "is learning", "learned"],
            answer: "is learning"
        }
    },
    vocabulary: [
        { item: "repository", explanation: "A central place where code is stored and managed (e.g., on GitHub).", example: "Please, commit your changes to the repository.", pronunciation: "/rɪˈpɒzɪtəri/" },
        { item: "branch", explanation: "A separate version of the code in a repository, used to work on a feature in isolation.", example: "Create a new branch for this feature.", pronunciation: "/brɑːntʃ/" },
        { item: "merge", explanation: "To combine the changes from one branch into another.", example: "After the review, I will merge the branch.", pronunciation: "/mɜːdʒ/" },
        { item: "issue", explanation: "A 'ticket' or entry in a tracking system that describes a bug, task, or improvement.", example: "I created a new issue for the bug.", pronunciation: "/ˈɪʃuː/" },
        { item: "commit message", explanation: "A short text describing the changes included in a commit.", example: "Write a clear commit message." },
        { item: "schema", explanation: "The structure or design of a database or other data system. It defines the tables, fields, and relationships.", example: "I need to update the database schema to add a new column.", pronunciation: "/ˈskiːmə/" },
        { item: "task", explanation: "(Recycled) An individual piece of work to be completed. A project is usually broken down into many smaller tasks.", example: "My current task is to fix the issue reported yesterday." },
        { item: "sprint", explanation: "(Recycled) A short period where the team works to complete a set amount of work.", example: "We planned three major tasks for this sprint." },
        { item: "fix", explanation: "(Recycled) To correct a bug.", example: "I'm working on a fix for this issue." },
    ],
    scenario: "Give an update on your work in a daily meeting.",
    speaking: "Currently, I am working on a new feature branch to fix issue number 25.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "work on", explanation: "To spend time and effort on a task.", example: "I need to work on the documentation." },
        { item: "look at", explanation: "To examine or review something.", example: "Can you look at my code?" },
        { item: "check out", explanation: "To switch to a different branch in Git.", example: "I need to check out the 'develop' branch." },
    ],
    compoundWords: [
        { item: "pull request", explanation: "A request to 'merge' (combine) your code changes into the main branch.", example: "I've opened a pull request for your review." },
        { item: "feature branch", explanation: "A branch created specifically to develop a new feature.", example: "All the code for the login is on the feature branch." }
    ],
    didYouKnow: "In Git, the main branch of a project is often called 'main' or 'master'. Developers create a 'feature branch' to work on a new feature in isolation. This prevents unstable code from breaking the main version of the application. Once the feature is complete and tested, it is 'merged' back into the main branch."
};
