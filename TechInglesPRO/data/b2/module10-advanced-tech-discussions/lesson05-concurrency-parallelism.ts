import { Lesson } from '../../../types';

export const lesson05: Lesson = {
    title: "Concurrency & Parallelism",
    grammar: {
        title: "Explaining Processes with Present Continuous",
        explanation: "Usa el Presente Continuo para describir múltiples acciones que ocurren al mismo tiempo o se gestionan en el mismo período, lo cual es perfecto para la concurrencia.\n\n- 'The first thread **is waiting** for the database, while the second thread **is processing** an image.'",
        examples: [
            "In this model, multiple tasks **are running** concurrently.",
            "The system isn't faster because the cores **are sitting** idle.",
            "While the network request **is being made**, the UI **is still responding** to user input. That's concurrency."
        ],
        commonMistakes: [
            {
                incorrect: "The first thread waits for the database, while the second thread processes an image.",
                correct: "The first thread is waiting for the database, while the second thread is processing an image.",
                explanation: "To describe actions happening simultaneously at this moment, the Present Continuous is more natural and accurate than the Simple Present."
            },
            {
                incorrect: "The cores is sitting idle.",
                correct: "The cores are sitting idle.",
                explanation: "'Cores' is a plural noun, so it requires the plural verb 'are', not 'is'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "In this model, multiple tasks ___ concurrently.",
            options: ["run", "are running", "is running"],
            answer: "are running"
        }
    },
    vocabulary: [
        { item: "concurrency", explanation: "La capacidad de un sistema para gestionar múltiples tareas al mismo tiempo, aunque no se ejecuten simultáneamente.", example: "Concurrency is about dealing with lots of things at once." },
        { item: "parallelism", explanation: "La capacidad de un sistema para ejecutar múltiples tareas simultáneamente, por ejemplo, en diferentes núcleos de CPU.", example: "Parallelism is about doing lots of things at once." },
        { item: "thread", explanation: "La unidad más pequeña de procesamiento que puede ser gestionada por un sistema operativo.", example: "We can use multiple threads to improve performance." },
        { item: "deadlock", explanation: "Una situación en la que dos o más procesos son incapaces de continuar porque cada uno está esperando a que el otro termine.", example: "The application froze due to a deadlock." },
        { item: "Could you repeat the analogy?", explanation: "Pide que repitan una analogía sobre concurrencia.", example: "I didn't quite get the chef analogy. Could you repeat it?" },
        { item: "Could you spell that?", explanation: "Pide que deletreen un término complejo.", example: "A: 'It's a 'deadlock'.' B: 'Could you spell that?'" },
        { item: "What's the difference between 'concurrency' and 'parallelism'?", explanation: "Pide una aclaración sobre la distinción clave de la lección.", example: "I'm still confused. What's the difference between 'concurrency' and 'parallelism'?" }
    ],
    scenario: "Explica la diferencia entre concurrencia y paralelismo a un desarrollador junior. Usa una analogía, como una persona haciendo malabares (concurrencia) vs. varias personas haciendo malabares (paralelismo).",
    speaking: "Concurrency is like a chef juggling multiple tasks: chopping vegetables, stirring a pot, and watching the oven. They are managing many things at once, but only doing one thing at any given microsecond. Parallelism is like having multiple chefs, each doing a different task at the exact same time.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "race condition", explanation: "(Recycled) Un error que ocurre cuando el resultado de un sistema depende de la secuencia o el tiempo de eventos incontrolables.", example: "Without proper locking, we will get a race condition." }
    ],
    didYouKnow: "A common analogy for a deadlock is two people meeting in a narrow hallway. They both try to step aside to let the other pass, but they end up mirroring each other's movements and get stuck, unable to move forward.",
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Kyle, Backend Developer from Austin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l05_accent_us.mp3",
        transcript: "So, the first thread is waiting for the I/O while the second thread is running its computation. That's concurrency. True parallelism would require multiple cores."
      },
      {
        accent: "British English (London)",
        speakerBio: "Priya, Developer from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l05_accent_uk.mp3",
        transcript: "The system crashed because of a deadlock. Two threads were waiting for each other to release a lock, so they were both stuck."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Felix, Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l05_accent_de.mp3",
        transcript: "Concurrency is when multiple tasks are making progress. But parallelism is when they are running at the exact same time."
      }
    ],
    readingActivity: {
        title: "Reading: The Coffee Shop Analogy",
        text: "Imagine a coffee shop. Concurrency is one barista making two coffees at the same time. He **is starting** the espresso machine for the first coffee. While the machine **is running**, he **is steaming** the milk for the second coffee. He is *managing* two tasks, but only *doing* one at any exact moment. This is concurrency.\n\nNow, imagine the same coffee shop with two baristas. One barista **is making** the first coffee, and at the exact same time, the second barista **is making** the second coffee. Two tasks are happening simultaneously. This is parallelism.\n\nConcurrency is about the structure of how you handle tasks, while parallelism is about the simultaneous execution of those tasks.",
        comprehensionQuestions: [
            { question: "In the analogy, what does one barista doing two tasks represent?", answer: "Concurrency." },
            { question: "What is required for parallelism in the coffee shop analogy?", answer: "Two (or more) baristas." }
        ]
    }
};