import { Lesson } from '../../../../types';

export const lesson02: Lesson = {
    title: "Simplifying Complex Ideas",
    grammar: {
        title: "Relative Clauses & Participle Clauses",
        explanation: "Usa estas cláusulas para añadir información sin crear frases largas y complicadas. \n**Relative**: 'Kubernetes, **which is an orchestration platform**, helps us manage containers.' \n**Participle**: '**Built using microservices**, our system is highly scalable.' (en lugar de 'Our system was built using microservices and it is highly scalable').",
        examples: ["We chose a database **that offers** high availability.", "**Running in the cloud**, our application can scale on demand.", "The code, **written in Rust**, is extremely fast."],
        commonMistakes: [
            {
                incorrect: "Kubernetes which is an orchestration platform helps us.",
                correct: "Kubernetes, which is an orchestration platform, helps us manage containers.",
                explanation: "The phrase 'which is an orchestration platform' is a non-defining relative clause (it adds extra information). It must be separated from the main sentence by commas."
            },
            {
                incorrect: "The system was built using microservices and it is highly scalable.",
                correct: "Built using microservices, our system is highly scalable.",
                explanation: "Using a participle clause ('Built using...') makes the sentence more concise and elegant, which is a common feature of advanced, formal writing."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Complete the sentence using a participle clause: ___, our system is highly scalable.",
            options: ["Built using microservices", "It was built using microservices", "To build using microservices"],
            answer: "Built using microservices"
        }
    },
    vocabulary: [
        { item: "analogy", explanation: "Una comparación entre dos cosas para explicar o aclarar una idea.", example: "He used an analogy to explain how a load balancer works." },
        { item: "abstraction", explanation: "Ocultar los detalles complejos de un sistema, mostrando solo la funcionalidad esencial.", example: "A good API is a form of abstraction." },
        { item: "simplification", explanation: "El proceso de hacer algo más simple o fácil de entender.", example: "The simplification of the user interface was a key goal." },
        { item: "concept", explanation: "Una idea abstracta.", example: "The concept of serverless computing can be hard to grasp at first." },
        { item: "metaphor", explanation: "Una figura retórica que describe un objeto o acción de una manera que no es literalmente cierta, pero ayuda a explicar una idea.", example: "He used the metaphor of a 'digital brain' to describe the AI." },
        { item: "high-level overview", explanation: "Una descripción general que evita los detalles.", example: "Give me the high-level overview, not the technical details." },
        { item: "Could you repeat the analogy?", explanation: "Pide que repitan una analogía o metáfora que no entendiste bien.", example: "That was a great comparison. Could you repeat the analogy about the waiter?" },
        { item: "Could you spell 'abstraction'?", explanation: "Pide que deletreen un término conceptual.", example: "Could you spell 'abstraction' for me?" },
        { item: "What does 'high-level overview' mean?", explanation: "Pide una aclaración sobre el nivel de detalle esperado.", example: "You're asking for a 'high-level overview'. What does that mean?" }
    ],
    scenario: "Explicar qué es y cómo funciona una arquitectura de microservicios a un público no técnico.",
    speaking: "Imagine a large, complex application as a single, big block of code. That's a monolith. Now, think of microservices as breaking that big block into many small, independent services, each doing one specific job. It's like having a team of specialists instead of one person who does everything.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "boil down", explanation: "Simplificar o reducir algo a sus partes más esenciales.", example: "Can you boil down this concept into one sentence?" },
        { item: "lay out", explanation: "Explicar o presentar algo de forma clara y organizada.", example: "She laid out the plan for the next quarter." },
        { item: "get across", explanation: "Comunicar una idea de manera que se entienda.", example: "It's a complex idea, but I hope I got it across." },
    ],
    compoundWords: [
        { item: "visual metaphor", explanation: "Usar una imagen o idea visual para representar un concepto complejo.", example: "He used a visual metaphor of building blocks to explain components." },
        { item: "learning curve", explanation: "(Recycled) La velocidad con la que alguien aprende una nueva habilidad. 'Steep learning curve' significa que es difícil de aprender.", example: "This new framework has a steep learning curve." }
    ],
    didYouKnow: "'Abstraction' is one of the most fundamental concepts in computer science. Every time you use a function or a library, you are using an abstraction. You don't need to know *how* it works internally, you only need to know *what* it does. Good abstractions are the key to managing complexity.",
    functionalChunks: {
        title: "Functional Chunks: Explaining for Clarity",
        chunks: [
            { chunk: "In simple terms, it's basically...", usage: "To introduce a simplified explanation." },
            { chunk: "Think of it like a...", usage: "To introduce an analogy or metaphor." },
            { chunk: "At a high level, all it does is...", usage: "To provide an overview without technical details." },
            { chunk: "The important thing to understand is that...", usage: "To focus the audience on the key concept." },
            { chunk: "Essentially, it's the difference between [concept A] and [concept B].", usage: "To explain by contrasting two ideas." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "Anna, Developer Advocate from New York",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m18_l02_accent_us.mp3",
        transcript: "Think of it like this: an API is like a restaurant waiter. You, the customer, don't need to know how the kitchen works. You just give your order to the waiter, and they bring you the food. That's a form of abstraction."
      },
      {
        accent: "British English (UK)",
        speakerBio: "Ben, Solutions Architect from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m18_l02_accent_uk.mp3",
        transcript: "In simple terms, the concept boils down to this: we separate the user interface from the business logic. I can lay out the details, but that's the high-level overview."
      },
      {
        accent: "German English (DE)",
        speakerBio: "Elke, Professor from Heidelberg",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m18_l02_accent_de.mp3",
        transcript: "The important thing to understand is the simplification. The user does not see the complex system. This abstraction is the key concept."
      }
    ],
    readingActivity: {
        title: "Reading: Explaining an API",
        text: "Explaining an API to a non-technical person can be difficult. The best way is to use an analogy. **Think of it like** a waiter in a restaurant. You, the customer, are the 'client application'. The kitchen is the 'server' where the data and logic live. You don't know how the kitchen works, and you don't need to.\n\nThe waiter is the API. You give your request to the waiter ('I'd like a salad'). The waiter takes your request to the kitchen, which prepares your food. Then, the waiter brings the food back to you (the 'response').\n\nThe API, **which is a kind of messenger**, is a form of **abstraction**. **Hiding all the complexity**, it provides a simple way for different systems to talk to each other.",
        comprehensionQuestions: [
            { question: "In the analogy, what does the 'kitchen' represent?", answer: "The server." },
            { question: "What is the main purpose of an API, according to the text?", answer: "To provide a simple way for different systems to talk to each other by hiding complexity (abstraction)." }
        ]
    }
};