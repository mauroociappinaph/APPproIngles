import { Lesson } from '../../../types';

export const lesson04: Lesson = {
    title: "Global State Concepts",
    grammar: {
        title: "Present Simple for Architectural Patterns",
        explanation: "To describe an architecture or a design pattern, we use the 'Present Simple' because we are talking about facts and truths about how the system is structured.",
        examples: [
            "The store **holds** the application state.",
            "A component **dispatches** an action to change the state.",
            "This pattern **prevents** 'prop drilling'.",
            "A global store **provides** a single source of truth."
        ],
        commonMistakes: [
            {
                incorrect: "The store is holding the application state.",
                correct: "The store holds the application state.",
                explanation: "When describing a general fact or the permanent function of a part of a system, use the Present Simple, not the Present Continuous."
            },
            {
                incorrect: "A component dispatch an action.",
                correct: "A component dispatches an action.",
                explanation: "Remember to add '-s' or '-es' to the verb for third-person singular subjects (like 'a component')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "This pattern ___ 'prop drilling'.",
            options: ["is preventing", "prevents", "prevent"],
            answer: "prevents"
        }
    },
    vocabulary: [
        { item: "state", explanation: "(Recycled) The information that an application needs to remember.", example: "The login status is part of the state." },
        { item: "global state", explanation: "State that is accessible from any part of the application.", example: "The shopping cart is part of the global state." },
        { item: "store", explanation: "The central object that holds the global state.", example: "User information is saved in the store." },
        { item: "action", explanation: "An object that describes a change that should happen to the state.", example: "When the user clicks 'add to cart', we dispatch an action." },
        { item: "holds / dispatches", explanation: "'Holds' means to contain or store. 'Dispatches' means to send off to a destination for a purpose.", example: "The store holds the data, and a component dispatches an action to change it.", pronunciation: "/hoʊldz/ /dɪˈspætʃɪz/" },
        { item: "single source of truth", explanation: "The principle that your application's state is stored in only one central place (the 'store').", example: "Using a global store provides a single source of truth." },
        { item: "prop drilling", explanation: "The problem of passing data down through many levels of nested components.", example: "We use a global store to avoid prop drilling." },
    ],
    scenario: "Explaining to a new team member why the project uses a global state 'store', focusing on the problem it solves ('prop drilling').",
    speaking: "We use a global store for state management to avoid 'prop drilling'. This means we don't have to pass props down through many components. Instead, any component can get the data it needs directly from the store. This gives us a single source of truth for our application's state.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
      { item: "pass down", explanation: "To pass data from a parent component to a child component (often as 'props').", example: "Without a store, we have to pass down the user state through five components." },
    ],
    compoundWords: [
        { item: "state management", explanation: "The process of managing the state of an application.", example: "We use Zustand for state management." },
        { item: "data flow", explanation: "The way data moves through an application.", example: "It's important to have a clear and unidirectional data flow." }
    ],
    didYouKnow: "In frontend frameworks like React, 'state' is the data that determines a component's behavior and rendering. When state changes, the component re-renders. Managing state effectively is one of the most important and challenging parts of building complex frontend applications.",
    readingActivity: {
      title: "Reading: State Management Docs",
      text: "Our application uses a global store for state management. The store **provides** a single source of truth for all shared data.\n\nHere is how it works:\n1. The central store **holds** the application state (e.g., user information).\n2. A component that needs data **gets** it directly from the store.\n3. When a component wants to change the data, it **dispatches** an action.\n4. The store **updates** its state in response to the action.\n\nThis pattern **prevents** 'prop drilling' and makes the data flow more predictable.",
      comprehensionQuestions: [
        { question: "What does the store hold?", answer: "The application state." },
        { question: "What does a component do to change the data?", answer: "It dispatches an action." }
      ]
    },
    functionalChunks: {
        title: "Functional Chunks: Explaining Architecture",
        chunks: [
            { chunk: "The main reason we use [X] is to avoid [Y].", usage: "To state the primary justification for an architectural choice." },
            { chunk: "This provides us with a single source of truth.", usage: "To state the main benefit of using a global store." },
            { chunk: "Instead of passing props down, components can...", usage: "To contrast the problem (prop drilling) with the solution." },
        ]
    }
};