import { Lesson } from '../../../types';

export const lesson05: Lesson = {
    title: "Legacy Systems & Deprecation",
    grammar: {
        title: "Future with 'will' and 'going to'",
        explanation: "Use 'will' for decisions or predictions and 'going to' for established plans, which is useful when discussing a system's future.\n\n- 'We **will deprecate** this endpoint in the next version.' (Prediction/Decision)\n- 'We **are going to migrate** all users to the new system next quarter.' (Established Plan)",
        examples: [
            "This function **will be** obsolete soon.",
            "The team **is going to** refactor the legacy code.",
            "Support for this version **will end** next year."
        ],
        commonMistakes: [
            {
                incorrect: "We are going to migrating the users.",
                correct: "We are going to migrate the users.",
                explanation: "After 'be going to', always use the base form of the verb (migrate), not the -ing form."
            },
            {
                incorrect: "This function will to be obsolete soon.",
                correct: "This function will be obsolete soon.",
                explanation: "After modal verbs like 'will', always use the base form of the verb without 'to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Support for this version ___ end next year.",
            options: ["is going to", "will to", "will"],
            answer: "will"
        }
    },
    vocabulary: [
        { item: "legacy system", explanation: "An old system, programming language, or software that is still in use.", example: "We spend a lot of time maintaining our legacy system.", pronunciation: "/ˈlɛɡəsi ˈsɪstəm/" },
        { item: "legacy code", explanation: "Old code that is difficult to change or maintain.", example: "We are going to refactor the legacy code." },
        { item: "deprecate", explanation: "To mark a software feature as obsolete and to be removed in the future.", example: "The documentation says this method is deprecated.", pronunciation: "/ˈdɛprəkeɪt/" },
        { item: "obsolete", explanation: "No longer produced or used; out of date.", example: "Once the new system is live, the old one will be obsolete.", pronunciation: "/ˈɒbsəliːt/" },
        { item: "migrate", explanation: "To move data or software from one system to another.", example: "We need to migrate our users from the old database to the new one.", pronunciation: "/ˈmaɪɡreɪt/" },
        { item: "next quarter", explanation: "A future three-month period in a company's financial calendar.", example: "The migration is planned for the next quarter." },
        { item: "reach", explanation: "(Verb) To arrive at a place, destination, or level.", example: "The software reached its end-of-life." },
    ],
    scenario: "You are in a planning meeting. Explain the plan to replace an old authentication service to your team.",
    speaking: "Our plan is to deprecate the old authentication service in Q3. We are going to build a new service and then migrate all client applications to use it. The old service will become obsolete by the end of the year.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
      { item: "phase out", explanation: "To remove or stop using something gradually.", example: "We are going to phase out the old API over the next six months." },
      { item: "switch over", explanation: "To change from one system to another.", example: "When will we switch over to the new database?" },
    ],
    compoundWords: [
        { item: "end-of-life (EOL)", explanation: "The date after which a product will no longer receive support.", example: "The operating system reached its end-of-life, so we must upgrade." }
    ],
    didYouKnow: "When a function is 'deprecated' in a programming language or library, it still works, but the compiler or linter will show a warning. This gives developers time to 'migrate' their code to the new function before the old one is removed completely in a future version."
};
