import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Negotiating Features and Deadlines",
    grammar: {
        title: "Conditionals (Type 2 & 3)",
        explanation: "Se usan para situaciones hipotéticas.\n**Type 2**: para el presente/futuro irreal ('If we **had** more developers, we **would finish** faster.').\n**Type 3**: para el pasado irreal ('If we **had known** that, we **would have chosen** a different path.').",
        examples: ["If we had more time, we would add more tests.", "If the client approved the budget, we could start next week.", "If we had started earlier, we would have finished by now."],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "If we ___ more time, we ___ more tests.",
            options: ["have/would add", "had/would add", "had/will add"],
            answer: "had/would add"
        }
    },
    vocabulary: [
        { item: "compromise", explanation: "Un acuerdo alcanzado donde cada parte cede algo.", example: "We reached a compromise on the project scope." },
        { item: "estimate", explanation: "Una aproximación del coste, tiempo o tamaño de algo.", example: "Can you give me an estimate for this task?" },
        { item: "deliverable", explanation: "Un producto o resultado tangible que se debe entregar.", example: "The final deliverable is the new mobile application." },
        { item: "milestone", explanation: "Un punto clave en el cronograma de un proyecto.", example: "The first milestone is to deliver the prototype." },
        { item: "scope creep", explanation: "La tendencia del alcance de un proyecto a expandirse con el tiempo.", example: "We need to avoid scope creep." },
        { item: "concession", explanation: "Algo que cedes en una negociación.", example: "We might have to make a concession on the deadline." },
        { item: "roadmap", explanation: "(Recycled) A strategic plan.", example: "This feature isn't on the current roadmap, so we'll need to negotiate its priority."},
        { item: "Could you repeat the proposed deadline?", explanation: "Pide que repitan una fecha o número clave en una negociación.", example: "I want to be sure I noted it correctly. Could you repeat the proposed deadline?" },
        { item: "Could you spell 'concession'?", explanation: "Pide que deletreen un término de negociación.", example: "That's a new business term for me. Could you spell 'concession'?" },
        { item: "What does 'scope creep' mean exactly?", explanation: "Pide una aclaración de un término común en la gestión de proyectos.", example: "I hear it a lot, but what does 'scope creep' mean exactly?" }
    ],
    scenario: "Negociar con un Product Manager sobre el alcance de un nuevo feature y su fecha de entrega.",
    speaking: "If we included all those features, we would need at least two more sprints. However, if we focus on the core functionality, we could deliver it by the end of the month.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "back down", explanation: "Retirar una demanda o posición en una discusión.", example: "The client didn't back down on their request." },
        { item: "hold off", explanation: "Retrasar o posponer una acción.", example: "Let's hold off on that decision until we have more data." },
        { item: "push back", explanation: "Resistir una idea o solicitar un retraso.", example: "We need to push back on the deadline; it's not realistic." },
    ],
    compoundWords: [
        { item: "project scope", explanation: "El trabajo total que se necesita para entregar un producto o servicio.", example: "Any new feature request is outside the project scope." },
        { item: "delivery timeline", explanation: "El cronograma para la entrega de un proyecto.", example: "We need to agree on a realistic delivery timeline." }
    ],
    didYouKnow: "'Scope creep' is often caused by not having a clear definition of 'done'. In Agile, a 'Definition of Done' is a formal checklist that a feature must satisfy before it can be considered complete. This makes it harder for stakeholders to ask for 'just one more small thing'.",
    functionalChunks: {
        title: "Functional Chunks: Diplomatic Negotiation",
        chunks: [
            { chunk: "I understand the importance of [feature], but given our current resources, it would be challenging to meet the [date] deadline.", usage: "To state a problem politely and professionally." },
            { chunk: "What if we deliver a simpler version first and iterate on it in the next quarter?", usage: "To propose an alternative solution (e.g., an MVP)." },
            { chunk: "If we re-prioritize [task X], we could allocate more resources to this.", usage: "To offer a compromise by suggesting a trade-off." },
            { chunk: "I’m afraid that’s outside the current scope.", usage: "To politely reject a request that is too large." },
            { chunk: "Unfortunately, that’s not feasible right now due to...", usage: "To reject a request with a clear reason." },
            { chunk: "My main concern is technical debt if we rush this.", usage: "To refute a request by highlighting technical risks." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "Brenda, Product Manager from New York",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m17_l01_accent_us.mp3",
        transcript: "If we had more engineers, we could meet that deadline. But given our current team size, we'll need to push back or reduce the project scope."
      },
      {
        accent: "British English (UK)",
        speakerBio: "Nigel, Engineering Lead from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m17_l01_accent_uk.mp3",
        transcript: "I'm afraid that's just not realistic. If we'd known about this new requirement earlier, we would have planned for it. We need to find a compromise."
      },
      {
        accent: "German English (DE)",
        speakerBio: "Holger, Manager from Stuttgart",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m17_l01_accent_de.mp3",
        transcript: "My estimate for this deliverable is six weeks. If you wanted it sooner, you would need to accept a reduction in scope. We must avoid scope creep."
      }
    ],
    readingActivity: {
        title: "Reading: Negotiating a Deadline",
        text: "PM: 'We need this new feature delivered by the end of Q3.'\n\nTech Lead: 'That timeline is very aggressive. If we **had** that deadline, we **would have to** cut corners on testing, which is risky.'\n\nPM: 'What if we reduce the scope? If we **removed** the 'advanced analytics' part, **could you deliver** the rest in Q3?'\n\nTech Lead: 'Yes, if we **reduced** the scope, that **would be** feasible. We could deliver the core feature in Q3 and the analytics in Q4. That's a good compromise.'\n\nPM: 'Excellent. Let's agree on that plan.'",
        comprehensionQuestions: [
            { question: "What is the Tech Lead's initial concern about the Q3 deadline?", answer: "That the team would have to cut corners on testing, which is risky." },
            { question: "What is the final compromise?", answer: "To deliver the core feature in Q3 and the analytics part in Q4." }
        ]
    }
};