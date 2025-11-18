import { Lesson } from '../../../types';

export const lesson05: Lesson = {
    title: "Current Actions & Problems",
    grammar: {
        title: "Present Continuous for Current Actions",
        explanation: "We use the **Present Continuous** for actions that are happening **right now** or in the current time period (e.g., this week, this sprint).\n\nStructure: **Subject + am/is/are + [verb]-ing**.",
        usage: "The Present Continuous is essential for daily stand-ups. It's how you answer the question, 'What are you working on right now?' (e.g., 'I **am debugging** the login page.').",
        examples: [
            "I **am working** on a bug fix right now.",
            "She **is testing** the new feature this morning.",
            "They **are not pushing** any code today.",
            "**Are you reviewing** my pull request?"
        ],
        commonMistakes: [
            {
                incorrect: "I working on a bug fix.",
                correct: "I am working on a bug fix.",
                explanation: "The Present Continuous always needs the verb 'to be' (am, is, are) before the -ing verb."
            },
            {
                incorrect: "He are debugging the service.",
                correct: "He is debugging the service.",
                explanation: "Use 'is' for he, she, and it. Use 'are' for you, we, and they."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "They ___ not pushing any code today.",
            options: ["is", "am", "are"],
            answer: "are"
        }
    },
    vocabulary: [
        { item: "working on", explanation: "Estar ocupado o en proceso de hacer una tarea.", example: "I'm working on ticket #567." },
        { item: "debugging", explanation: "El proceso de encontrar y corregir errores en el código.", example: "He is debugging the payment service.", pronunciation: "/diːˈbʌɡɪŋ/" },
        { item: "running", explanation: "Ejecutando un programa o test.", example: "The test suite is running now." },
        { item: "loading", explanation: "El proceso de un sistema que está cargando datos o preparando algo.", example: "The page is still loading, please wait.", pronunciation: "/ˈloʊdɪŋ/" },
        { item: "Could you repeat what you are working on?", explanation: "Pide que aclaren la tarea actual en una 'stand-up'.", example: "Sorry, I didn't hear you. Could you repeat what you are working on?" },
        { item: "Could you spell the ticket number?", explanation: "Pide que deletreen un número o código de ticket.", example: "A: 'I'm working on ticket JIRA-one-two-B.' B: 'Could you spell that ticket number?'" },
        { item: "What does 'debugging' mean?", explanation: "Pide el significado de un término sobre una acción en progreso.", example: "You said you are 'debugging'. What does that mean?" }
    ],
    scenario: "En tu 'daily stand-up', explicar en qué estás trabajando en este momento.",
    speaking: "Good morning. Currently, I'm working on the user authentication feature. The tests are running now.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
      { item: "hold on", explanation: "Esperar por un corto período de tiempo.", example: "Hold on, the system is loading." },
      { item: "look for", explanation: "Buscar o intentar encontrar algo.", example: "I am looking for the documentation file." },
    ],
    compoundWords: [
        { item: "in progress", explanation: "Una tarea o proceso que ha comenzado pero no ha terminado.", example: "The deployment is currently in progress." }
    ],
    didYouKnow: "In programming, the concept of a 'current action' is called 'state'. The UI shows a 'loading' spinner because the application's state is currently 'fetching data'. When the data arrives, the state changes to 'success' and the UI updates to show the information."
};
