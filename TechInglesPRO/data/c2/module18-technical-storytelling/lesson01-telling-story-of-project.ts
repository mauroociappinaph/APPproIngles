import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Telling the Story of a Project",
    grammar: {
        title: "Narrative Tenses",
        explanation: "Combina diferentes tiempos verbales del pasado para contar una historia: \n**Past Simple** para la secuencia de eventos. \n**Past Continuous** para el contexto o acciones de fondo. \n**Past Perfect** para eventos que ocurrieron antes de otros eventos en el pasado.",
        examples: ["We **started** the project last year. While we **were developing** the first version, we **realized** that we **had underestimated** the complexity.", "By the time we **launched**, we **had already onboarded** our first beta testers."],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "While we ___ the first version, we realized we had underestimated the complexity.",
            options: ["developed", "were developing", "had developed"],
            answer: "were developing"
        }
    },
    vocabulary: [
        { item: "challenge", explanation: "Un problema difícil que requiere esfuerzo para superar.", example: "Our biggest challenge was scaling the database." },
        { item: "iteration", explanation: "El proceso de repetir y refinar un proceso o producto.", example: "We developed the product over several iterations." },
        { item: "outcome", explanation: "El resultado o consecuencia de una acción.", example: "The outcome of the project was a 20% increase in user engagement." },
        { item: "milestone", explanation: "Un punto clave en un proyecto.", example: "Launching the beta was our first major milestone." },
        { item: "lesson learned", explanation: "Conocimiento ganado a través de la experiencia.", example: "A key lesson learned was to test earlier." },
        { item: "turning point", explanation: "Un momento en el que ocurre un cambio decisivo.", example: "The turning point was when we decided to switch to a new database." },
        { item: "deployment", explanation: "(Recycled) A software release.", example: "The story of our project began with a very simple first deployment." },
        { item: "Could you repeat the final outcome?", explanation: "Pide que repitan una parte clave de la historia, como el resultado.", example: "That's a great story. Could you repeat the final outcome?" },
        { item: "Could you spell 'milestone'?", explanation: "Pide que deletreen un término de gestión de proyectos.", example: "Could you spell 'milestone' for me?" },
        { item: "What does 'turning point' mean in this story?", explanation: "Pide una aclaración del papel de un evento en la narrativa.", example: "You said the 'turning point' was the database switch. What does that mean in this story?" }
    ],
    scenario: "Presentar un caso de éxito técnico a los directivos de la empresa.",
    speaking: "When we began, we were facing a major challenge with performance. We had tried several solutions, but nothing had worked. Then, we decided to iterate on a new caching strategy, and the final outcome was a system that was 50% faster.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "look back on", explanation: "Recordar o pensar en algo del pasado.", example: "Looking back on the project, I think we did a great job." },
        { item: "build up", explanation: "Desarrollar o crear algo gradualmente.", example: "We built up the system from scratch." },
        { item: "end up", explanation: "Terminar en un lugar o situación particular, a menudo inesperadamente.", example: "We ended up rewriting the entire module." },
    ],
    compoundWords: [
        { item: "project journey", explanation: "La historia de un proyecto desde su inicio hasta su finalización.", example: "He described the entire project journey, including the ups and downs." },
        { item: "use case", explanation: "Un escenario específico de cómo un sistema puede ser utilizado.", example: "This feature covers a very important use case for our customers." }
    ],
    didYouKnow: "In UX design, a 'user journey map' is a form of technical storytelling. It visually tells the story of a user's experience with a product, from their initial contact to their final goal. It includes their actions, thoughts, and feelings at each step, helping the team build empathy and identify pain points.",
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "James, Tech Lead from Austin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m18_l01_accent_us.mp3",
        transcript: "When we started, we were facing a huge challenge. We had tried a few iterations, but nothing was working. The turning point was when we brought in a new architect."
      },
      {
        accent: "British English (UK)",
        speakerBio: "Helen, Product Owner from Manchester",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m18_l01_accent_uk.mp3",
        transcript: "Looking back on the project, the main lesson learned was the importance of user testing. The final outcome was successful, but it was a difficult journey."
      },
      {
        accent: "German English (DE)",
        speakerBio: "Michael, Engineer from Munich",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m18_l01_accent_de.mp3",
        transcript: "We started the project. While we were developing it, we realized we had made a mistake in the planning. We ended up changing the entire use case."
      }
    ],
    readingActivity: {
        title: "Reading: A Project Case Study",
        text: "**The Challenge**: When we **started** the 'Phoenix' project, our main application **was suffering** from severe performance issues. Our initial investigation **showed** that the database schema, which **had been designed** five years prior, was not optimized for our current use case.\n\n**The Journey**: For several weeks, we **were iterating** on different indexing strategies. The **turning point came** when we **realized** the problem was not the indexes, but the query itself. We **ended up** completely rewriting the data access layer.\n\n**The Outcome**: The final **outcome** was a 70% reduction in average response time. The key **lesson learned** was that we should have challenged our initial assumptions earlier. By the time we **finished**, we **had created** a much more scalable system.",
        comprehensionQuestions: [
            { question: "What was the application doing when the project started?", answer: "It was suffering from severe performance issues." },
            { question: "What did the team realize was the real problem?", answer: "That the problem was the query itself, not the indexes." }
        ]
    }
};