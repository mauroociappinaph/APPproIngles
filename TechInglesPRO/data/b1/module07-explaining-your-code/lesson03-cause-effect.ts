import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "Cause, Effect & Contrast",
    grammar: {
        title: "Conditionals & Connectors",
        explanation: "Use the Zero Conditional for predictable cause-effect relationships. Use connectors to link ideas and build complex sentences.\n\n- **Zero Conditional**: 'If + Present Simple, ... Present Simple'.\n- **Reason**: 'because', 'since'.\n- **Result**: 'so'.\n- **Contrast**: 'although', 'while'.",
        examples: [
            "If you **click** this button, the modal **opens**.",
            "The test fails **because** the data is incorrect.",
            "**Since** the API is now stable, we can build the UI.",
            "The server was slow, **so** I restarted it.",
            "**Although** the code works, it is not very readable.",
            "The frontend team worked on the UI **while** the backend team optimized the database."
        ],
        commonMistakes: [
            {
                incorrect: "If you will click this button, the modal opens.",
                correct: "If you click this button, the modal opens.",
                explanation: "In the 'if' clause of a zero conditional sentence, use the Present Simple, not 'will'."
            },
            {
                incorrect: "Because the server was slow, so I restarted it.",
                correct: "Because the server was slow, I restarted it. / The server was slow, so I restarted it.",
                explanation: "Avoid using two connectors (like 'because' and 'so') for the same cause-effect relationship. One is enough."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ the code works, it is not very readable.",
            options: ["So", "Because", "Although"],
            answer: "Although"
        }
    },
    vocabulary: [
        { item: "condition", explanation: "A situation that must exist for something else to happen.", example: "The condition is that the user must be logged in." },
        { item: "result", explanation: "The consequence of an action.", example: "The result of the function is a boolean value." },
        { item: "trigger", explanation: "An event that causes a process to start.", example: "The trigger for the email notification is a new database entry.", pronunciation: "/ˈtrɪɡər/" },
        { item: "event", explanation: "An action or occurrence, often detected by a program.", example: "We need to handle the 'click' event." },
        { item: "webhook", explanation: "An automated message sent from an app when something happens. It has a message (payload) which is sent to a unique URL.", example: "We use a webhook to notify our system when a payment is successful.", pronunciation: "/ˈwɛbhʊk/" },
        { item: "performance improvement", explanation: "A change that makes a system faster or more efficient.", example: "Caching the data resulted in a significant performance improvement." },
        { item: "work backward", explanation: "To solve a problem by starting from the result and finding the cause.", example: "To debug, you often have to work backward from the error message." },
    ],
    scenario: "Explaining to a QA colleague how a piece of logic works in the application.",
    speaking: "It's simple: if the user enters the correct password, the system grants access.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
      { item: "lead to", explanation: "To result in something.", example: "This error will lead to a system crash if we don't fix it." },
      { item: "result in", explanation: "To cause a particular result.", example: "The code change resulted in a performance improvement." },
    ],
    compoundWords: [
        { item: "cause and effect", explanation: "The relationship between an event (the cause) and a second event (the effect).", example: "We need to understand the cause and effect of this bug." },
        { item: "if-then statement", explanation: "A conditional programming statement.", example: "The logic is a simple if-then statement." }
    ],
    didYouKnow: "In debugging, finding the 'root cause' is essential. A single bug can cause a chain reaction of failures (a 'cascading failure'). Debugging is the process of working backward from the final effect to find the initial cause.",
    readingActivity: {
      title: "Reading: System Logic",
      text: "This document explains the logic for the notification system.\n\nIf a user **creates** a new post, it **triggers** an event. The system listens for this event. **Since** we need to notify followers, the system gets the follower list from the database. **Although** this process is usually fast, it can be slow if the user has many followers.\n\nThe database query was slow, **so** we added a cache. The result is a big performance improvement.",
      comprehensionQuestions: [
        { question: "What is the trigger for the notification event?", answer: "A user creates a new post." },
        { question: "Why was a cache added?", answer: "Because the database query was slow." }
      ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Chris, QA Engineer from San Jose",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l03_accent_us.mp3",
        transcript: "So, the logic is simple. If the user clicks this button, it triggers the API call. If the call is successful, then the result is displayed."
      },
      {
        accent: "British English (London)",
        speakerBio: "Ben, Developer from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l03_accent_uk.mp3",
        transcript: "Right, it's a zero conditional. When the condition is true, this event is fired. If it's false, nothing happens."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Anna, Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l03_accent_de.mp3",
        transcript: "The cause and effect is clear. If the memory is full, the application crashes. This is a predictable result."
      }
    ]
};