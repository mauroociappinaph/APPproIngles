import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Reporting Discussions",
    grammar: {
        title: "Reported Speech",
        explanation: "Se usa para contar lo que otra persona ha dicho, pero sin citar sus palabras exactas. Los tiempos verbales suelen cambiar (e.g., Present Simple -> Past Simple). En conversaciones avanzadas, esto también se aplica a modales y condicionales.\n\n- **Statements**: `said that...` o `told me that...`\n- **Questions**: `asked if...` (para preguntas sí/no) o `asked what/where/why...` (para preguntas WH-)",
        rules: [
            { from: "Present Simple ->", to: "Past Simple" },
            { from: "Present Continuous ->", to: "Past Continuous" },
            { from: "will ->", to: "would" },
            { from: "can ->", to: "could" },
        ],
        examples: [
            "**Direct**: 'I **am working** on the API.' -> **Reported**: He said that he **was working** on the API.",
            "**Direct**: 'We **will finish** the sprint on Friday.' -> **Reported**: She said they **would finish** the sprint on Friday.",
            "**Direct**: '**Is** the deployment finished?' -> **Reported**: He asked **if** the deployment **was** finished.",
            "**Direct**: '**What** is the problem?' -> **Reported**: She asked **what** the problem **was**.",
            "**Direct (Conditional)**: 'I **would have reviewed** it if I **had had** time.' -> **Reported**: He said he **would have reviewed** it if he **had had** time."
        ],
        commonMistakes: [
            {
                incorrect: "He said that he is working on the API.",
                correct: "He said that he was working on the API.",
                explanation: "When reporting past speech, you usually need to shift the tense back. Present Continuous ('is working') becomes Past Continuous ('was working')."
            },
            {
                incorrect: "She asked what is the problem.",
                correct: "She asked what the problem was.",
                explanation: "In reported questions, the word order is like a statement (subject + verb), not a direct question. So, 'the problem was', not 'was the problem'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Direct: 'Is the deployment finished?' -> Reported: He asked ___ the deployment ___ finished.",
            options: ["if / was", "that / is", "if / is"],
            answer: "if / was"
        }
    },
    vocabulary: [
        { item: "summary", explanation: "Una breve declaración de los puntos principales de algo.", example: "Can you give me a quick summary of the meeting?" },
        { item: "minutes", explanation: "Las notas oficiales escritas de una reunión.", example: "I am writing the minutes for the planning meeting." },
        { item: "action item", explanation: "(Recycled) A task that needs to be done after a meeting.", example: "She said the main action item was to update the docs." },
        { item: "key takeaway", explanation: "(Recycled) The most important point to remember.", example: "He told me the key takeaway was that we need to improve testing." },
        { item: "Could you repeat what he said?", explanation: "Pide que repitan lo que alguien dijo en una reunión.", example: "Sorry, I didn't hear that. Could you repeat what he said about the deadline?" },
        { item: "Could you spell that name?", explanation: "Pide que deletreen el nombre de alguien mencionado en un reporte.", example: "A: 'He said we should talk to 'Yusuke'.' B: 'Could you spell that name?'" },
        { item: "What does 'action item' mean?", explanation: "Pide el significado de un término común al reportar reuniones.", example: "What is an 'action item'?" }
    ],
    scenario: "Tu manager se perdió la 'daily stand-up' y te pide un resumen por Slack. Reporta lo que dijeron dos de tus compañeros usando 'reported speech'.",
    speaking: "Direct speech: 'We can't deploy today because the tests are failing.' Now, report this. (She said that...)",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "sum up", explanation: "Resumir.", example: "To sum up, he said the project was on track." },
        { item: "follow up", explanation: "(Recycled) Continuar la comunicación sobre algo.", example: "She said she would follow up with an email." }
    ],
    compoundWords: [
        { item: "meeting minutes", explanation: "El registro escrito de una reunión.", example: "Could you please send out the meeting minutes?" },
    ],
    didYouKnow: "In distributed systems, a 'leader election' process is a discussion where servers (nodes) communicate to decide which one will be the 'leader'. The leader then has special responsibilities. When a new server takes over, it might report what the old leader said or what its last known state was, which is a technical form of 'reported speech'.",
    readingActivity: {
        title: "Reading: Meeting Minutes",
        text: "Project Phoenix - Meeting Minutes\n\n**Summary**: The team discussed the Q3 release.\n\n*   Maria **said that** she **was working** on the final tests.\n*   Leo **told us that** he **had found** a critical bug.\n*   The project manager **asked if** the team **could fix** the bug before Friday.\n*   Leo **said that** he **would try** his best.\n\n**Action Item**: The manager told Leo to follow up with a status report.",
        comprehensionQuestions: [
            { question: "What did Maria say she was working on?", answer: "She said she was working on the final tests." },
            { question: "What did the project manager ask?", answer: "He asked if the team could fix the bug before Friday." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Amy, Project Manager from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m09_l02_accent_us.mp3",
        transcript: "So, to sum up, Jen said that she was working on the API. Mike asked what the deadline was, and she told him it would be ready by Friday."
      },
      {
        accent: "British English (London)",
        speakerBio: "George, Developer from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m09_l02_accent_uk.mp3",
        transcript: "In the meeting, Sarah said that the deployment couldn't go ahead. She asked if we had finished the testing, and I told her we hadn't."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Dieter, Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m09_l02_accent_de.mp3",
        transcript: "The manager asked what the problem was. I said that the tests were failing. He told me that I should fix it."
      }
    ]
};