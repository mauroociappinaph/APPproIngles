import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Performance Optimization",
    grammar: {
        title: "Modal Verbs of Probability & Double Comparatives",
        explanation: "Use modal verbs to express your level of certainty when diagnosing a problem. Use double comparatives to describe a cause-and-effect relationship between two things that change.\n\n- **Modals**: 'The slow response **might** be a database lock.'\n- **Double Comparatives**: '**The more** we cache, **the faster** the response time will be.'",
        usage: "During debugging or performance analysis, you rarely know the exact cause of a problem at first. Use modals to form hypotheses. Use double comparatives to explain the relationship between an action and its performance impact.",
        examples: [
            "The slow response **might** be due to a database lock. (Possibility)", 
            "That **can't** be right, I just tested it. (Impossibility)", 
            "This change **must** be the cause of the bug. (High certainty)",
            "**The more** data we load, **the slower** the application gets.",
            "**The less** complex the query, **the better** the performance."
        ],
        commonMistakes: [
            {
                incorrect: "This change can be the cause of the bug.",
                correct: "This change must be the cause of the bug.",
                explanation: "'Can' expresses possibility, but if you have strong evidence and are almost certain, 'must' is the correct modal verb of deduction."
            },
            {
                incorrect: "More data we load, slower the application gets.",
                correct: "The more data we load, the slower the application gets.",
                explanation: "The double comparative structure requires 'the' before both comparative adjectives (The more..., the slower...)."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ complex the query, ___ the performance.",
            options: ["The less/the better", "Less/better", "The less/better"],
            answer: "The less/the better"
        }
    },
    vocabulary: [
        { item: "caching", explanation: "Almacenar datos temporalmente para poder acceder a ellos más rápido en el futuro.", example: "Implementing a caching layer will reduce latency." },
        { item: "throughput", explanation: "La cantidad de datos o trabajo que un sistema puede procesar en un período de tiempo determinado.", example: "We need to increase the system's throughput." },
        { item: "optimization", explanation: "El proceso de hacer un sistema más eficiente.", example: "Performance optimization is our top priority this quarter." },
        { item: "benchmark", explanation: "Una prueba estándar para medir el rendimiento.", example: "We ran a benchmark to compare the two databases." },
        { item: "bottleneck", explanation: "(Recycled) A point in the system that slows overall performance.", example: "The database query is the main bottleneck." },
        { item: "improvement", explanation: "(Recycled) Making something better.", example: "Caching is a common performance improvement technique."},
        { item: "function", explanation: "(Recycled) A block of code that performs a task.", example: "This function is a performance bottleneck because it's called too often."},
        { item: "Could you repeat that?", explanation: "Pide que repitan una hipótesis sobre un problema de rendimiento.", example: "A: 'It might be a caching issue.' B: 'Sorry, could you repeat that?'" },
        { item: "Could you spell that?", explanation: "Pide que deletreen un término de optimización.", example: "A: 'We need to improve the 'throughput'.' B: 'Could you spell that?'" },
        { item: "What does 'caching' mean?", explanation: "Pide la definición de un término de optimización de rendimiento.", example: "You said it might be a 'caching' issue. What does that mean?" }
    ],
    scenario: "Analizar un problema de rendimiento y proponer posibles causas y soluciones.",
    speaking: "The API is slow. It might be a problem with the database query. If we optimize it, it must improve the response time. It could also be a network issue.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "speed up", explanation: "Hacer que algo vaya más rápido.", example: "We need to find a way to speed up the data processing." },
        { item: "slow down", explanation: "Hacer que algo vaya más lento.", example: "The new feature slowed down the entire application." },
        { item: "drill down", explanation: "Investigar algo en mayor profundidad.", example: "We need to drill down into the logs to find the root cause." },
    ],
    compoundWords: [
        { item: "cache hit", explanation: "Cuando se encuentra un dato solicitado en la caché.", example: "A high cache hit ratio is good for performance." },
        { item: "request queue", explanation: "Una cola donde se almacenan las solicitudes entrantes antes de ser procesadas.", example: "The request queue is getting too long, we need more servers." }
    ],
    didYouKnow: "A famous saying in performance optimization is, 'Premature optimization is the root of all evil.' This means that developers should not waste time making code faster until they have proof (from a 'benchmark' or 'profiling' tool) that a specific part of the code is actually a bottleneck.",
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Kevin, Performance Engineer from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l02_accent_us.mp3",
        transcript: "The response time is too high. It might be a caching issue. It could also be a bottleneck in the database. It can't be the network, I already checked that."
      },
      {
        accent: "British English (London)",
        speakerBio: "Clare, SRE from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l02_accent_uk.mp3",
        transcript: "This must be the cause of the slowdown. The benchmarks show a clear regression. This change could be the optimization we need to speed things up."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Ralf, Backend Developer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l02_accent_de.mp3",
        transcript: "The throughput is very low. It might be a problem in the request queue. This optimization must improve the situation."
      }
    ],
    readingActivity: {
        title: "Reading: Performance Analysis Chat",
        text: "Sarah: 'The dashboard is loading very slowly. What's going on?'\n\nTom: 'I'm looking into it. The slowdown **must be** in the backend. It **can't be** the frontend, because the static assets are loading quickly.'\n\nSarah: 'What do you think it is?'\n\nTom: 'It **might be** a database query. I noticed that **the more** filters you apply, **the slower** it gets. It **could also be** a caching problem. I'll drill down into the logs.'",
        comprehensionQuestions: [
            { question: "Why is Tom sure the problem is not in the frontend?", answer: "Because the static assets are loading quickly." },
            { question: "What is the relationship between filters and speed that Tom noticed?", answer: "The more filters are applied, the slower the dashboard gets." }
        ]
    }
};