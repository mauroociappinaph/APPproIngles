import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Acronyms & Communication Shorthand",
    grammar: {
        title: "Understanding Business Shorthand",
        explanation: "Every company has its own jargon, but some acronyms are universal in the tech and business world. Understanding them is key to following strategic conversations and asynchronous communication (like email and Slack).",
        examples: ["**FYI**, our main **OKR** for this quarter is to increase user engagement.", "The **PoC** was successful. What's the **ETA** for the full feature?", "Please send me the report by **EOD**. **ASAP**."],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "What does the acronym 'EOD' stand for?",
            options: ["End of Discussion", "End of Day", "End of Deployment"],
            answer: "End of Day"
        }
    },
    vocabulary: [
        { item: "OKR (Objectives and Key Results)", explanation: "A goal-setting framework to define and track objectives and their outcomes.", example: "We review our OKRs every month." },
        { item: "KPI (Key Performance Indicator)", explanation: "A measurable value that demonstrates how effectively a company is achieving key business objectives.", example: "One of our KPIs is daily active users." },
        { item: "PoC (Proof of Concept)", explanation: "A small project to test if an idea is viable.", example: "We need to build a PoC before we invest more resources." },
        { item: "EOD (End of Day)", explanation: "The end of the business day.", example: "I'll finish the task by EOD." },
        { item: "FYI (For Your Information)", explanation: "Para tu información. Se usa para compartir información sin requerir una acción.", example: "FYI, the server will be down for maintenance tonight." },
        { item: "ASAP (As Soon As Possible)", explanation: "Tan pronto como sea posible. Se usa para indicar urgencia.", example: "Please fix this bug ASAP." },
        { item: "ETA (Estimated Time of Arrival)", explanation: "El tiempo estimado para la finalización o llegada de algo.", example: "What's the ETA for the new feature?" },
        { item: "TL;DR (Too Long; Didn't Read)", explanation: "Demasiado largo; no lo leí. Se usa para dar un resumen de un texto largo.", example: "TL;DR: the meeting is cancelled." },
        { item: "comms", explanation: "(Jargon) Short for 'communications'. Refers to internal or external company communication.", example: "Who is handling the comms for this product launch?" },
        { item: "stakeholder", explanation: "A person with an interest or concern in something, especially a business.", example: "We need to present our progress to the stakeholders." },
        { item: "Could you repeat that acronym?", explanation: "Pide que repitan un acrónimo que no escuchaste bien.", example: "Sorry, the audio was bad. Could you repeat that acronym?" },
        { item: "How do you spell 'stakeholder'?", explanation: "Pide que deletreen un término de negocio.", example: "How do you spell 'stakeholder'?" },
        { item: "What does 'OKR' stand for?", explanation: "Pide el significado de un acrónimo.", example: "I'm new to this framework. What does 'OKR' stand for?" }
    ],
    scenario: "Write a short email updating your manager on your progress, using at least three acronyms from the list.",
    speaking: "In a meeting, your manager says: 'The main KPI for this quarter's OKR is user retention. I need a PoC for the new loyalty feature by EOD Friday.' Explain what this means.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "business goal", explanation: "A specific objective a company wants to achieve.", example: "Our main business goal is to expand into the European market." }
    ],
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "Kim, Product Manager from California",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l01_accent_us.mp3",
        transcript: "FYI, I need that PoC done ASAP, preferably by EOD. It's a key KPI for our quarterly OKRs. What's the ETA on that?"
      },
      {
        accent: "British English (UK)",
        speakerBio: "George, Manager from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l01_accent_uk.mp3",
        transcript: "Right, the TL;DR is that the project is behind schedule. I need an update on the main KPI by end of day, please."
      },
      {
        accent: "German English (DE)",
        speakerBio: "Martina, Team Lead from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l01_accent_de.mp3",
        transcript: "For your information, the objective for this quarter is to finish the proof of concept. The deadline is end of day on Friday."
      }
    ],
    readingActivity: {
        title: "Reading: A Project Update Email",
        text: "Subject: Update on Project Phoenix\n\nHi Team,\n\n**FYI**, I just spoke with the main stakeholder. They are happy with the progress on the **PoC** (Proof of Concept).\n\nThe main **OKR** for this quarter is to launch the beta version. They need an **ETA** for this. I told them I would get back to them by **EOD** today.\n\n**TL;DR**: The stakeholder is happy, but we need to provide a launch date **ASAP**.",
        comprehensionQuestions: [
            { question: "What does 'ETA' stand for?", answer: "Estimated Time of Arrival (or completion)." },
            { question: "What does the author need to do by EOD?", answer: "Provide an ETA for the beta launch." }
        ]
    }
};