import { Lesson } from "../../../types"

export const lesson04: Lesson = {
  title: "Asking Questions & Giving Short Answers",
  difficulty: "Beginner",
  grammar: {
    title: "Asking Questions & Giving Short Answers",
    explanation:
      "There are two main types of questions:\n\n1.  **WH- Questions**: To ask for specific information (What?, Who?, Where?, etc.).\n\n2.  **Yes/No Questions**: To confirm information. The answer is 'yes' or 'no'.\n\nWhen answering Yes/No questions, it is natural to use short answers with the auxiliary verb (be, do) to sound more polite and fluent.",
    usage:
      "Asking good questions is a key skill for a developer. Giving natural short answers is key for smooth communication.",
    examples: [
      "**What** is your job title?",
      "**When** is the meeting?",
      "**Is** she the new designer? -> Yes, she **is**.",
      "**Are** you from Spain? -> No, I**'m not**.",
      "**Do** you work on the frontend team? -> Yes, I **do**.",
      "**Does** he have access to the server? -> No, he **doesn't**.",
    ],
    commonMistakes: [
      {
        incorrect: "You are the new designer?",
        correct: "Are you the new designer?",
        explanation:
          "For Yes/No questions with 'to be', invert the subject and the verb (Are you...? Is he...?)",
      },
      {
        incorrect: "Does she is the designer?",
        correct: "Is she the designer?",
        explanation:
          "When the main verb is 'to be', you don't need the auxiliary 'do/does'. Just invert the subject and verb.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "___ he have access to the server? -> No, he ___.",
      options: ["Do/do", "Does/doesn't", "Is/isn't"],
      answer: "Does/doesn't",
    },
  },
  vocabulary: [
    {
      item: "laptop",
      explanation: "Un ordenador portátil.",
      example: "My laptop is new.",
      pronunciation: "/ˈlæptɒp/",
    },
    {
      item: "keyboard",
      explanation: "El periférico para escribir.",
      example: "I have a mechanical keyboard.",
      pronunciation: "/ˈkiːbɔːrd/",
    },
    {
      item: "headset",
      explanation: "Auriculares con micrófono, para llamadas.",
      example: "I need a headset for the meeting.",
      pronunciation: "/ˈhɛdsɛt/",
    },
    {
      item: "click / type",
      explanation: "Acciones básicas con el ratón y el teclado.",
      example: "Click on the 'submit' button and type your name.",
    },
    {
      item: "open / restart",
      explanation: "Abrir un programa o reiniciar una máquina.",
      example: "Please, open the file and restart your computer.",
    },
    {
      item: "mute / unmute",
      explanation: "Silenciar o activar tu micrófono en una llamada.",
      example: "You are on mute. Please unmute yourself.",
      pronunciation: "/mjuːt/ /ʌnˈmjuːt/",
    },
    {
      item: "share screen",
      explanation: "Mostrar tu pantalla a otros en una videollamada.",
      example: "Can you share your screen to show me the error?",
    },
    {
      item: "Could you repeat that?",
      explanation: "Pide que repitan una instrucción que no entendiste.",
      example:
        "A: 'You need to restart the server.' B: 'Sorry, could you repeat that?'",
    },
    {
      item: "Could you spell that?",
      explanation: "Pide que deletreen un comando o nombre de archivo.",
      example:
        "A: 'The file is 'config.yml'.' B: 'Could you spell that file name?'",
    },
    {
      item: "What does 'share screen' mean?",
      explanation:
        "Pide el significado de una acción o término que no conoces.",
      example: "You said 'share screen'. What does that mean?",
    },
  ],
  scenario:
    "Estás en tu primera semana y necesitas pedir información básica a un compañero.",
  speaking:
    "Excuse me, I have a question. How do I connect to the test server?",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [],
  compoundWords: [
    {
      item: "user interface",
      explanation:
        "La parte visual de una aplicación con la que el usuario interactúa.",
      example: "What do you think of the new user interface?",
      pronunciation: "/ˈjuːzər ˈɪntərfeɪs/",
    },
  ],
  didYouKnow:
    "In API design, questions are fundamental. A 'query' to a database or a 'GET request' to an API are forms of asking 'What data matches these criteria?' or 'Where can I find this resource?'. The entire web is built on a question-and-answer model between clients and servers.",
  readingActivity: {
    title: "Reading: A Simple Q&A Chat",
    text: "Alex: Hi Maria, I have a question. Is this the right server?\n\nMaria: Hi Alex. No, it isn't. That is the old server.\n\nAlex: Oh, okay. Do you have the new server address?\n\nMaria: Yes, I do. I will send it to you now.\n\nAlex: Thank you! One more question. When is the deadline for this task?\n\nMaria: The deadline is tomorrow at 5 p.m.",
        comprehensionQuestions: [
      {
        question: "Does Maria have the new server address?",
        answer: "Yes, she does.",
      },
    ],
  },
  listeningActivity: {
    title: "Listening: A Quick Question",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l04_listening.mp3",
    transcript:
      "A: 'Excuse me, do you have a moment?' B: 'Yes, I do. What's up?' A: 'Where is the main meeting room?' B: 'It's on the second floor.'",
    comprehensionQuestions: [
      {
        question: "What does speaker A ask for?",
        answer: "The location of the main meeting room.",
      },
      {
        question: "Where is the meeting room?",
        answer: "On the second floor.",
      },
    ],
  },
  pronunciationClinic: {
    title: "Pronunciation Clinic: Rising Intonation",
    explanation:
      "For Yes/No questions, your voice should rise in pitch at the end. This signals to the listener that you are expecting a 'yes' or 'no' answer.",
    examples: [
      {
        term: "Is she the new designer? ↗",
        phonetic: "/ɪz ʃi ðə njuː dɪˈzaɪnər/",
        tip: "Practice saying the sentence with your voice going up at the end.",
      },
      {
        term: "Do you work on the frontend team? ↗",
        phonetic: "/duː juː wɜːrk ɒn ðə ˈfrʌntɛnd tiːm/",
        tip: "The intonation should rise on the word 'team'.",
      },
    ],
  },
  functionalChunks: {
    title: "Functional Chunks: Getting Information",
    chunks: [
      {
        chunk: "Excuse me, I have a question.",
        usage: "A polite way to interrupt someone and ask for help.",
      },
      {
        chunk: "Do you have a moment?",
        usage: "To check if someone is free to talk.",
      },
      {
        chunk: "Can you tell me where...?",
        usage: "To ask for the location of something.",
      },
      {
        chunk: "I'm not sure how to...",
        usage: "To explain you don't know the process for something.",
      },
    ],
  },
  globalAccentLab: [
    {
      accent: "American English (Texas)",
      speakerBio: "Dave, Senior Developer from Austin",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l04_accent_us.mp3",
      transcript:
        "Hey, you got a question? Sure, what's up? How can I help you? Where are you trying to find the file?",
    },
    {
      accent: "British English (RP)",
      speakerBio: "Eleanor, Team Lead from London",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l04_accent_uk.mp3",
      transcript:
        "Excuse me, sorry to bother you. Could you tell me who the product manager is for this project? And when is the next meeting?",
    },
    {
      accent: "German English (Munich)",
      speakerBio: "Stefan, Engineer from Munich",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l04_accent_de.mp3",
      transcript:
        "I have a question. Why is this button not working? And how do I restart the local server?",
    },
  ],
}
