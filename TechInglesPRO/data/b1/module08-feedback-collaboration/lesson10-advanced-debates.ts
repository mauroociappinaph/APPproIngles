import { Lesson } from '../../../types';

export const lesson10: Lesson = {
    title: "Advanced Grammar for Technical Debates",
    grammar: {
        title: "Relative Clauses, Gerunds/Infinitives & Question Tags",
        explanation: "To make your arguments more fluid and precise, use these advanced structures:\n\n- **Relative Clauses**: Use `who` (for people), `which` (for things), and `that` (for both) to add information without starting a new sentence.\n- **Gerunds & Infinitives**: Use verb forms as nouns after certain verbs (`I enjoy debugging`, `We need to refactor`).\n- **Question Tags**: Use a short question at the end of a statement to ask for confirmation. The rule is: positive statement, negative tag. Negative statement, positive tag.",
        examples: [
            "The developer **who wrote this** is on vacation.",
            "This is the library **that I was talking about**.",
            "I enjoy **debugging** complex issues.",
            "We decided **to use** a different library.",
            "This is the best solution, **isn't it?**",
            "You completed the task, **didn't you?**",
            "He doesn't work on the backend, **does he?**"
        ],
        commonMistakes: [
            {
                incorrect: "The developer which wrote this is on vacation.",
                correct: "The developer who wrote this is on vacation.",
                explanation: "For people, always use the relative pronoun 'who' (or 'that'). 'Which' is used for things."
            },
            {
                incorrect: "We decided use a different library.",
                correct: "We decided to use a different library.",
                explanation: "The verb 'decide' is followed by an infinitive with 'to'."
            },
            {
                incorrect: "This is the best solution, no?",
                correct: "This is the best solution, isn't it?",
                explanation: "A question tag is formed with the auxiliary verb from the main sentence and a pronoun. For 'This is...', the tag is 'isn't it?'."
            },
            {
                incorrect: "The server is down, is it?",
                correct: "The server is down, isn't it?",
                explanation: "For a positive statement ('The server is down'), the question tag must be negative ('isn't it?')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "You completed the task, ___?",
            options: ["don't you", "didn't you", "is it"],
            answer: "didn't you"
        }
    },
    vocabulary: [
        { item: "refactor", explanation: "(Recycled) To restructure existing computer code.", example: "I suggest refactoring this component." },
        { item: "implement", explanation: "To put a decision or plan into effect.", example: "We plan to implement this new feature next quarter." },
        { item: "decision", explanation: "(Recycled) A conclusion or resolution reached after consideration.", example: "That's a good decision, isn't it?" },
        { item: "solution", explanation: "A means of solving a problem.", example: "The solution that you proposed is the most effective." },
        { item: "clause", explanation: "A unit of grammatical organization, containing a subject and a verb. A relative clause adds extra information.", example: "The clause 'which fixes the main bug' gives us more detail about the change.", pronunciation: "/klɔːz/" },
        { item: "next quarter", explanation: "A future three-month period in a company's financial calendar, used for planning.", example: "We plan to implement this new feature next quarter.", pronunciation: "/nɛkst ˈkwɔːrtər/" }
    ],
    scenario: "You are in a code review meeting. Use the grammar structures from this lesson to give feedback on a colleague's code and confirm your understanding of the changes.",
    speaking: "This looks good. The change, which fixes the main bug, is well-written. We should consider refactoring the other function too, shouldn't we? I enjoy working on this part of the codebase.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [],
    didYouKnow: "In English, a 'that' in a relative clause can often be omitted. For example, 'This is the library (that) I was talking about.' Omitting it is common in spoken English and makes you sound more natural.",
    readingActivity: {
      title: "Reading: A Code Review Discussion",
      text: "Anna: This pull request is ready, **isn't it?**\n\nBen: Mostly. The change, **which fixes the performance issue**, looks good. But the developer **who wrote this** forgot to update the documentation. We need **to update** the docs before we can merge, **don't we?**\n\nAnna: You're right. I enjoy **writing** documentation, so I can do it. You've already reviewed the code, **haven't you?**\n\nBen: Yes. The solution **that you proposed** is much better. I've approved it.",
      comprehensionQuestions: [
        { question: "What does the relative clause 'which fixes the performance issue' describe?", answer: "It describes 'the change'." },
        { question: "What did the developer forget to do?", answer: "Update the documentation." }
      ]
    },
};