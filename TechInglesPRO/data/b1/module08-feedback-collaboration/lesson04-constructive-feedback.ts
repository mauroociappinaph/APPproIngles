import { Lesson } from '../../../types';

export const lesson04: Lesson = {
    title: "Constructive Feedback & Reviews",
    grammar: {
        title: "Softening Language & Recommendations",
        explanation: "When giving feedback, 'softening' your language makes it more constructive and less direct. Use words like 'maybe', 'perhaps', or modals like 'could' to turn commands into suggestions. This is a key skill for professional communication.",
        examples: [
            "Direct: 'This code is confusing.' -> Softened: '**Perhaps we could** add some comments to make this clearer.'",
            "Direct: 'You need to fix this.' -> Softened: '**I'd suggest** we refactor this function for better readability.'",
            "**Maybe** we can try a different approach next time.",
        ],
        commonMistakes: [
            {
                incorrect: "You must change this. It's confusing.",
                correct: "I found this a little confusing. Perhaps we could add a comment?",
                explanation: "Direct commands can sound aggressive. Softening the language with 'perhaps' and framing it as a suggestion is more collaborative."
            },
            {
                incorrect: "I suggest to refactor this.",
                correct: "I suggest we refactor this. / I suggest refactoring this.",
                explanation: "After 'suggest', you can use a clause with 'that' (often omitted) like 'I suggest (that) we refactor...', or use a gerund (-ing form) 'I suggest refactoring...'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ we can try a different approach next time.",
            options: ["I demand", "Maybe", "You must"],
            answer: "Maybe"
        }
    },
    vocabulary: [
        { item: "suggest", explanation: "To mention an idea, possible plan, or action for other people to consider.", example: "I suggest we allocate more time for testing.", pronunciation: "/səˈdʒɛst/" },
        { item: "improve", explanation: "(Recycled) To make something better.", example: "How can we improve our workflow?", pronunciation: "/ɪmˈpruːv/" },
        { item: "feedback", explanation: "(Recycled) Information about performance used for improvement.", example: "Let's start the feedback session.", pronunciation: "/ˈfiːdbæk/" },
        { item: "constructive", explanation: "Having a useful or helpful purpose; tending to build up.", example: "Please provide constructive feedback, not just criticism.", pronunciation: "/kənˈstrʌktɪv/" },
        { item: "positive", explanation: "Good or useful. Focusing on strengths.", example: "Let's start with some positive feedback.", pronunciation: "/ˈpɒzətɪv/" },
        { item: "praise", explanation: "To express admiration or approval for someone's achievements.", example: "It's important to give praise for a job well done." },
        { item: "area for improvement", explanation: "A polite way to refer to a weakness or something that needs to be better.", example: "One area for improvement is our documentation." },
        { item: "allocate", explanation: "To give something (like time or resources) to someone as their share of a total amount.", example: "We need to allocate more time for testing.", pronunciation: "/ˈæləkeɪt/" },
        { item: "vile", explanation: "(Adjective, Very Strong) Extremely unpleasant. This is unprofessional language to use for feedback. Instead of saying 'This code is vile', use constructive phrasing like 'This function is a bit complex; perhaps we could refactor it for clarity?'.", example: "Using words like 'vile' or 'terrible' to describe a colleague's work is not constructive.", pronunciation: "/vaɪl/" },
        { item: "entitled", explanation: "(Adjective, Negative) Believing oneself to be inherently deserving of special treatment. Describing a colleague as 'entitled' is unprofessional and not constructive. Focus on specific behaviors instead of labels.", example: "Instead of saying 'He is entitled', it's better to say 'He seems to expect his PRs to be reviewed immediately, which isn't always possible. We should discuss team priorities.'", pronunciation: "/ɪnˈtaɪtld/" }
    ],
    scenario: "Participating in a sprint retrospective or a peer review session, giving and receiving feedback on the team's work.",
    speaking: "I think the project went well, but one area for improvement could be our testing process. Maybe we could add more integration tests next sprint.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "point out", explanation: "(Recycled) To draw attention to something.", example: "He pointed out a few areas for improvement in my code." },
        { item: "work on", explanation: "To spend time improving something.", example: "Thanks for the feedback. I will work on that." }
    ],
    compoundWords: [
        { item: "feedback session", explanation: "A meeting specifically for giving and receiving feedback.", example: "Our weekly feedback session is very productive." },
        { item: "peer review", explanation: "Evaluation of a person's work by others in the same field or team.", example: "We do anonymous peer reviews every quarter." }
    ],
    didYouKnow: "In code reviews, a common format for constructive feedback is the 'Nitpick' prefix. A comment like '[Nitpick]: Could you add a space here?' signals that the suggestion is minor and not a blocker. This helps separate important feedback from small style preferences."
};
