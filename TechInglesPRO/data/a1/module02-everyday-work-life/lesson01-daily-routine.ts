import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Daily Routine in Tech",
    grammar: {
        title: "Simple Present, Negatives & Adverbs of Frequency",
        explanation: "We use the **Simple Present** for habits and routines. We often use it with **Adverbs of Frequency** (always, usually, sometimes, never) to say *how often* we do something.\n\n- Adverbs go **before** the main verb: 'I **always** check my email.'\n- But **after** the verb 'to be': 'The server **is never** down.'\n\nTo make negatives, we use `don't` and `doesn't`.",
        usage: "Use these to describe your work habits with more detail. 'I **usually** start at 9 AM.' 'I **don't work** on weekends.'",
        examples: [
            "I **always** attend the daily stand-up.", 
            "She **usually deploys** to production on Fridays.", 
            "He **sometimes doesn't fix** bugs on the frontend team.",
            "I **never work** on weekends.",
            "They **are not always** ready for the deployment."
        ],
        commonMistakes: [
            {
                incorrect: "I check always my email.",
                correct: "I always check my email.",
                explanation: "Adverbs of frequency (like 'always', 'usually') go before the main verb, but after the verb 'to be'."
            },
            {
                incorrect: "He don't work on weekends.",
                correct: "He doesn't work on weekends.",
                explanation: "For he/she/it, use 'doesn't' (does not) to make a negative sentence in the simple present."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The server ___ never down.",
            options: ["is", "be", "are"],
            answer: "is"
        }
    },
    vocabulary: [
        { item: "deploy", explanation: "Poner el software en producción para que los usuarios puedan usarlo.", example: "We deploy the new version every two weeks.", pronunciation: "/dɪˈplɔɪ/" },
        { item: "code", explanation: "Escribir instrucciones para un programa de computadora.", example: "I need to code a new function.", pronunciation: "/koʊd/" },
        { item: "review", explanation: "Examinar el código de otra persona para encontrar errores o sugerir mejoras.", example: "Please review my pull request.", pronunciation: "/rɪˈvjuː/" },
        { item: "test", explanation: "Verificar que el software funciona correctamente.", example: "We must test the application before deploying.", pronunciation: "/tɛst/" },
        { item: "fix", explanation: "Corregir un error o 'bug' en el código.", example: "I have to fix a bug in the login page.", pronunciation: "/fɪks/" },
        { item: "always", explanation: "At all times; on all occasions (100%).", example: "I always test my code before pushing." },
        { item: "usually", explanation: "In most cases; normally.", example: "I usually have lunch at 12:30." },
        { item: "sometimes", explanation: "Occasionally, rather than all of the time.", example: "The build sometimes fails for no reason." },
        { item: "never", explanation: "At no time in the past or future; on no occasion (0%).", example: "He never forgets to write documentation." },
        { item: "commit", explanation: "Guardar cambios en el repositorio de código.", example: "I need to commit my changes before I leave.", pronunciation: "/kəˈmɪt/" },
        { item: "push", explanation: "Subir tus 'commits' a un repositorio remoto (como GitHub).", example: "Don't forget to push your code at the end of the day.", pronunciation: "/pʊʃ/" }
    ],
    scenario: "Describe your typical workday using adverbs of frequency.",
    speaking: "I usually start my day with the stand-up meeting. I always check my emails first. I sometimes do pair programming, but I never deploy code on a Monday.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "clean up", explanation: "Eliminar archivos innecesarios u organizar un sistema para que esté más ordenado.", example: "I have a script that cleans up the temporary files every night." },
        { item: "log on", explanation: "Sinónimo de 'log in', conectarse a un sistema.", example: "I log on to Slack as soon as I start working." },
        { item: "shut down", explanation: "Apagar una computadora o sistema.", example: "Don't forget to shut down your computer at the end of the day." },
        { item: "look into", explanation: "Investigar un problema.", example: "I'll look into the bug reported this morning." },
        { item: "get back to", explanation: "Responder a alguien más tarde.", example: "I don't have the answer now, but I'll get back to you." },
    ],
    compoundWords: [
        { item: "codebase", explanation: "La colección completa de código fuente para un proyecto de software.", example: "Our codebase is very large and complex.", pronunciation: "/ˈkoʊdbeɪs/" },
        { item: "bugfix", explanation: "Una corrección a un error de software.", example: "I'm working on a critical bugfix.", pronunciation: "/ˈbʌɡfɪks/" }
    ],
    didYouKnow: "Many tech routines are automated using 'cron jobs' (on Linux/Mac) or 'Scheduled Tasks' (on Windows). These are scripts that run automatically at a specific time or on a recurring schedule, performing tasks like daily backups, sending report emails, or cleaning up temporary files.",
    readingActivity: {
      title: "Reading: A Developer's Day",
      text: "My name is Sarah, and I'm a developer. I **usually** start work at 9 a.m. I **always** check my emails first. Then, I attend the daily stand-up meeting. In the morning, I **usually** code new features. I **sometimes** review my colleagues' code. We **never** deploy new code on a Friday. My team **doesn't work** on the weekend.",
      comprehensionQuestions: [
        { question: "What does Sarah always do first?", answer: "She always checks her emails." },
        { question: "When do they never deploy new code?", answer: "They never deploy new code on a Friday." }
      ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Mike, Frontend Developer from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m02_l01_accent_us.mp3",
        transcript: "So, I usually code in the morning, and then I review pull requests after lunch. I try to push my commits before I log off."
      },
      {
        accent: "British English (RP)",
        speakerBio: "Charlotte, Backend Developer from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m02_l01_accent_uk.mp3",
        transcript: "My typical day? Well, first I fix any urgent bugs. Then I'll code new features. We deploy every other Friday."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Jonas, Full-stack Developer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m02_l01_accent_de.mp3",
        transcript: "Normally I test my code in the morning. Then I commit and push my changes. After that, I review the code of my team."
      }
    ]
};