import { Lesson } from '../../../types';

export const lesson09: Lesson = {
    title: "Advanced State Management Patterns",
    grammar: {
        title: "Conditionals & Comparatives for Trade-offs",
        explanation: "Usa condicionales y comparativos para discutir los 'trade-offs' de diferentes patrones de gestión de estado.\n\n- **Comparatives**: 'Sagas are **more powerful** but also **more complex** than Thunks.'\n- **Conditionals**: '**If** we need to handle race conditions, Sagas **would be** a better choice.'",
        examples: [
            "Using memoized selectors is **more performant** because it prevents unnecessary re-renders.",
            "**If** the API call is slow, an optimistic UI **will provide** a better user experience.",
            "This approach is **less boilerplate** but also **less scalable**."
        ],
        commonMistakes: [
            {
                incorrect: "Sagas are powerfuller than Thunks.",
                correct: "Sagas are more powerful than Thunks.",
                explanation: "For longer adjectives like 'powerful', use 'more' to create the comparative form."
            },
            {
                incorrect: "If the API call would be slow, an optimistic UI will provide a better UX.",
                correct: "If the API call is slow, an optimistic UI will provide a better UX.",
                explanation: "This is a first conditional (real possibility). The 'if' clause should be in the Present Simple, not 'would be'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Using memoized selectors is ___ because it prevents unnecessary re-renders.",
            options: ["more performant", "performanter", "most performant"],
            answer: "more performant"
        }
    },
    vocabulary: [
        { item: "state", explanation: "(Recycled) The information an application needs to remember.", example: "We need a robust solution for managing our application's state." },
        { item: "store", explanation: "(Recycled) A central place to hold the application state.", example: "The user data is fetched and then placed in the store." },
        { item: "boilerplate", explanation: "Code that has to be used in many places with little or no alteration.", example: "This new library requires a lot less boilerplate than Redux.", pronunciation: "/ˈbɔɪlərpleɪt/" },
        { item: "optimistic UI", explanation: "An interface that updates immediately, assuming an asynchronous operation will succeed, and then reverts if it fails.", example: "An optimistic UI provides a much faster perceived performance." },
        { item: "memoization", explanation: "An optimization technique where the result of an expensive function call is cached and returned for the same inputs.", example: "We use memoization in our selectors to prevent re-calculating derived data.", pronunciation: "/ˌmɛmoʊɪˈzeɪʃən/" }
    ],
    scenario: "In an architectural meeting, you are debating whether to use a simple state management solution or a more complex but powerful one like Redux Saga. Use conditionals and comparatives to argue the trade-offs.",
    speaking: "If we only have simple API calls, a basic solution is fine. But if we need to handle complex asynchronous flows, like a checkout process, then a more powerful library would be a better long-term choice. It's more complex, but it's also more scalable.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [
        { item: "state management", explanation: "(Recycled) The process of managing the data that an application needs.", example: "Choosing a state management library is a key architectural decision." },
        { item: "race condition", explanation: "(Recycled) An error where the outcome depends on the unpredictable sequence of events.", example: "Libraries like Redux Saga have built-in tools to help manage race conditions." }
    ],
    didYouKnow: "An 'optimistic UI' is a great example of a user experience trade-off. You are 'optimistically' assuming the server request will succeed and updating the UI instantly. This feels much faster to the user. The trade-off is that you have to write extra code to handle the case where the request fails and you need to 'roll back' the UI change."
};
