import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Giving Feedback",
    grammar: {
        title: "Conditional Type 1",
        explanation: "Used to talk about real or probable situations in the future. Structure: If + [present simple], ... will + [base verb].",
        examples: ["If we **add** this index, the query **will be** faster.", "If you **push** your code, I **will review** it.", "The build **will fail** if we **don't update** the dependencies."],
        commonMistakes: [
            {
                incorrect: "If you will add comments, the code will be better.",
                correct: "If you add comments, the code will be better.",
                explanation: "In the 'if' clause of a first conditional sentence, use the Present Simple, not 'will'."
            },
            {
                incorrect: "The build fails if we don't update the dependencies.",
                correct: "The build will fail if we don't update the dependencies.",
                explanation: "For predicting a likely future result, use 'will' in the main clause. Using the present simple ('fails') implies it's a general truth (Zero Conditional), which is also possible but less common for a specific future action."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "If you ___ your code, I ___ it.",
            options: ["push/will review", "will push/review", "push/review"],
            answer: "push/will review"
        }
    },
    vocabulary: [
        { item: "performance", explanation: "The speed and efficiency of a system.", example: "We need to analyze the performance of this page." },
        { item: "improvement", explanation: "An addition or change that makes something better.", example: "This is a great improvement to the user experience." },
        { item: "testing", explanation: "The process of evaluating software to find defects.", example: "Our testing process is very thorough." },
        { item: "thorough", explanation: "Detailed and careful.", example: "We need to do a thorough code review.", pronunciation: "/ˈθɜːroʊ/" },
        { item: "readability", explanation: "The ease with which code can be read and understood.", example: "Adding comments will improve the code's readability." },
        { item: "suggestion", explanation: "An idea or proposal.", example: "I have a suggestion to refactor this function." },
        { item: "concern", explanation: "A matter of interest or importance; a worry.", example: "My main concern is about the scalability of this solution.", pronunciation: "/kənˈsɜːrn/" },
        { item: "rule of thumb", explanation: "(Idiom) A broadly accurate guide or principle, based on practice rather than theory.", example: "As a rule of thumb, a function should not be longer than 50 lines.", pronunciation: "/ruːl əv θʌm/" },
        { item: "memoization", explanation: "An optimization technique that stores the results of expensive function calls and returns the cached result when the same inputs occur again.", example: "We can use memoization to improve the performance of this component.", pronunciation: "/ˌmɛmoʊɪˈzeɪʃən/" },
        { item: "core concept", explanation: "A fundamental idea or principle.", example: "Immutability is a core concept in functional programming." },
    ],
    scenario: "Reviewing a colleague's Pull Request (PR).",
    speaking: "This looks great. If you add a comment here, it will be easier for others to understand this logic in the future.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "bring up", explanation: "To mention a topic for discussion.", example: "Please bring up any concerns during the review." },
        { item: "point out", explanation: "To draw attention to something.", example: "He pointed out a potential bug in my code." },
        { item: "take on board", explanation: "To accept and consider an idea or feedback.", example: "Thanks for the feedback, I'll take it on board." },
    ],
    compoundWords: [
        { item: "code review", explanation: "The process of reviewing another developer's code to improve quality.", example: "A good code review can prevent many bugs." },
        { item: "feedback loop", explanation: "The process of giving and receiving feedback to improve continuously.", example: "We have a strong feedback loop in our team." }
    ],
    didYouKnow: "The 'feedback loop' is a core concept in control theory and cybernetics. In systems thinking, it describes a situation where the output of an action is 'fed back' as input for future actions. In agile development, short feedback loops (like daily stand-ups and quick code reviews) are essential for continuous improvement."
};
