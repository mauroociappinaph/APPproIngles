import { Lesson } from '../../../types';

export const lesson06: Lesson = {
    title: "Fetching Data & UI States",
    grammar: {
        title: "Present Continuous for Processes",
        explanation: "We use the 'Present Continuous' to describe a process that is happening now, like waiting for data from an API.\n\nStructure: **Subject + is/are + [verb]-ing**.",
        examples: [
            "The component **is fetching** data.",
            "The page **is loading**.",
            "Why **is** it **taking** so long?"
        ],
        commonMistakes: [
            {
                incorrect: "The page load.",
                correct: "The page is loading.",
                explanation: "To describe an action in progress right now, you need the Present Continuous (is/are + verb-ing), not the Simple Present."
            },
            {
                incorrect: "It taking so long.",
                correct: "It is taking so long.",
                explanation: "Don't forget the verb 'to be' (is, are) in a Present Continuous sentence."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Why ___ it taking so long?",
            options: ["does", "is", "do"],
            answer: "is"
        }
    },
    vocabulary: [
        { item: "fetch", explanation: "To get data from a source, like an API.", example: "We need to fetch the user data when the component mounts." },
        { item: "API", explanation: "(Recycled) Application Programming Interface; how programs communicate.", example: "The frontend calls the user API." },
        { item: "endpoint", explanation: "(Recycled) A specific URL of an API.", example: "The endpoint for user data is '/api/users'." },
        { item: "request", explanation: "A request for data to a server.", example: "The browser is making a request to the server." },
        { item: "response", explanation: "(Recycled) The server's answer to a request.", example: "We received a '404 Not Found' response." },
        { item: "loading state", explanation: "The state of the UI while it is waiting for data to arrive.", example: "We show a spinner during the loading state." },
        { item: "error state", explanation: "The state of the UI when the data request fails.", example: "If the API fails, we show an error state to the user." },
        { item: "success state", explanation: "The state of the UI when the data has been received correctly.", example: "In the success state, we display the user's name." },
        { item: "idle", explanation: "Not active or in use. In UI state, this is the state before any data fetching has started.", example: "The component is idle until the user clicks the button.", pronunciation: "/ˈaɪdl/" },
        { item: "bandwidth", explanation: "The maximum rate of data transfer across a network path. Low bandwidth can cause slow loading times.", example: "The user might have low bandwidth, so we should optimize our images.", pronunciation: "/ˈbændwɪdθ/" }
    ],
    scenario: "A colleague asks you why a part of the page is showing a spinner (loading icon). Explain the process.",
    speaking: "The component is fetching data from the user API. Right now, it's in a loading state. If the request fails, it will show an error message. If it succeeds, it will display the data.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "show up", explanation: "To appear or become visible.", example: "The data isn't showing up on the page." },
        { item: "fall back to", explanation: "To use a backup option if the main one fails.", example: "If the image fails to load, we fall back to a default avatar." }
    ],
    compoundWords: [
        { item: "user interface (UI)", explanation: "(Recycled) The visual part of an application.", example: "The user interface should be responsive during data fetching." },
        { item: "API request", explanation: "A request to an API.", example: "The component makes an API request on load." }
    ],
    didYouKnow: "Modern web applications often manage asynchronous data fetching with a 'state machine'. A component can be in one of several states: 'idle' (before the request starts), 'loading' (waiting for the response), 'success' (data arrived), or 'error' (the request failed). The UI automatically updates to reflect the current state.",
    readingActivity: {
      title: "Reading: Developer Notes on UI States",
      text: "When the user opens the page, the component is in an **idle** state.\n\nWhen the user clicks 'Load Data', the component **is fetching** the data from the API. This is the **loading state**. The page shows a spinner because it **is loading**.\n\nIf the API request is good, the component moves to the **success state**. The data shows up.\n\nIf the request fails, the component moves to the **error state**. An error message is displayed because the data **is not loading** correctly.",
      comprehensionQuestions: [
        { question: "What is the UI state when the component is waiting for data?", answer: "The loading state." },
        { question: "What happens in the error state?", answer: "An error message is displayed." }
      ]
    },
};