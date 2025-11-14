import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Architecture Trade-offs",
    grammar: {
        title: "Comparatives, Superlatives & Defining Relative Clauses",
        explanation: "Use comparatives and superlatives to compare options. Use defining relative clauses (with `that`, `which`, `who`) to give essential information about what you're talking about.\n\n- **Comparatives**: 'bigger', 'more complex'.\n- **Superlatives**: 'the biggest', 'the most complex'.\n- **Defining Relative Clauses**: Provides essential information. No commas.",
        examples: ["Using microservices is **more scalable** than a monolith.", "This is the **fastest** database for this use case.", "The architecture **that we choose now** will affect us for years to come.", "A developer **who understands scalability** is essential for this project."],
        commonMistakes: [
            {
                incorrect: "This is the more fast database.",
                correct: "This is the fastest database.",
                explanation: "For short adjectives like 'fast', the superlative is formed with '-est', not 'more'."
            },
            {
                incorrect: "A developer which understands scalability is essential.",
                correct: "A developer who understands scalability is essential.",
                explanation: "When referring to people, use the relative pronoun 'who' (or 'that'). 'Which' is used for things."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "A developer ___ understands scalability is essential for this project.",
            options: ["which", "who", "what"],
            answer: "who"
        }
    },
    vocabulary: [
        { item: "scalability", explanation: "La capacidad de un sistema para manejar una cantidad creciente de trabajo.", example: "Scalability is a key requirement for this project." },
        { item: "latency", explanation: "El retraso o tiempo que tarda en transferirse un paquete de datos.", example: "We need to reduce the API latency." },
        { item: "redundancy", explanation: "La duplicación de componentes críticos de un sistema para aumentar la fiabilidad.", example: "We have a redundancy system for our database." },
        { item: "maintainability", explanation: "La facilidad con la que un sistema de software puede ser modificado.", example: "Code readability is important for maintainability." },
        { item: "rationale", explanation: "The set of reasons or logical basis for a course of action.", example: "Could you explain the rationale behind this architectural choice?" },
        { item: "assessment", explanation: "The evaluation or estimation of the nature, quality, or ability of someone or something.", example: "My assessment is that this approach is too risky." },
        { item: "critique", explanation: "A detailed analysis and assessment of something, especially a literary, philosophical, or political theory.", example: "Please provide a constructive critique of the proposal." },
        { item: "flaw", explanation: "A mark, fault, or other imperfection that mars a substance or object.", example: "The main flaw in this argument is that it ignores the security implications." },
        { item: "trade-off", explanation: "(Recycled) A compromise where one quality is sacrificed for another.", example: "There is a trade-off between performance and development speed." },
        
    ],
    scenario: "Discutir las ventajas y desventajas de usar una arquitectura de microservicios frente a un monolito.",
    speaking: "A monolithic architecture is simpler to develop initially, but a microservices approach is more scalable and flexible in the long term.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "scale up", explanation: "Aumentar la capacidad de un sistema.", example: "We need to scale up our servers to handle the traffic." },
        { item: "roll out", explanation: "Lanzar o desplegar un nuevo producto o servicio gradualmente.", example: "We are going to roll out the new feature to 10% of users first." },
        { item: "weigh up", explanation: "Considerar los pros y los contras de algo.", example: "We need to weigh up the benefits against the costs." },
    ],
    compoundWords: [
        { item: "cloud provider", explanation: "Una empresa que ofrece servicios de computación en la nube (e.g., AWS, Azure, Google Cloud).", example: "Which cloud provider are we using?" },
        { item: "load balancer", explanation: "Un dispositivo que distribuye el tráfico de red entre varios servidores.", example: "The load balancer ensures that no single server is overwhelmed." }
    ],
    didYouKnow: "The CAP Theorem is a famous trade-off in distributed systems. It states that a distributed database can only provide two of the following three guarantees: Consistency (every read receives the most recent write), Availability (every request receives a response), and Partition tolerance (the system continues to operate despite network failures). You have to choose which two are most important for your system.",
    functionalChunks: {
        title: "Functional Chunks: Formal Debate & Critique",
        chunks: [
            { chunk: "We implemented this framework because it improves scalability.", usage: "To justify a technical choice by stating its benefit." },
            { chunk: "Although both solutions work, Docker containers provide better isolation.", usage: "To make a formal comparison while acknowledging another option's validity." },
            { chunk: "My assessment of this proposal is that...", usage: "To formally begin a critique or analysis." },
            { chunk: "Could you elaborate on the rationale for this decision?", usage: "To politely ask for the justification behind a choice." },
            { chunk: "A potential flaw I've identified is...", usage: "To point out a specific weakness in a proposal or argument." },
            { chunk: "This is a solid foundation, but have you considered how it will scale?", usage: "A common peer review phrase to give positive feedback while raising a point for improvement." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Brenda, Staff Engineer from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l01_accent_us.mp3",
        transcript: "A monolith is definitely simpler, but I think a microservices approach is more scalable in the long run. The biggest trade-off is the initial complexity."
      },
      {
        accent: "British English (London)",
        speakerBio: "Ian, Architect from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l01_accent_uk.mp3",
        transcript: "I agree. Maintainability is better with microservices, but the latency between services is often higher. We need to weigh up the pros and cons carefully."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Anja, Senior Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l01_accent_de.mp3",
        transcript: "The most important factor is the scalability. For this, microservices are better. The monolith is the fastest solution now, but not for the future."
      }
    ],
    readingActivity: {
        title: "Reading: Architecture Debate",
        text: "Alex: 'I think we should use a monolith. It's the **simplest** solution for a new project.'\n\nMaria: 'I disagree. A monolith is **less maintainable** in the long run. The architecture **that I propose** is based on microservices. It's **more complex** now, but it's also **more scalable**.'\n\nAlex: 'The developer **who works on the payment service** will need to communicate with the user service. That adds latency.'\n\nMaria: 'That's true. But the main benefit **that microservices give us** is team autonomy. It's the **most important** factor for a growing company.'",
        comprehensionQuestions: [
            { question: "What is Alex's main reason for wanting a monolith?", answer: "It's the simplest solution for a new project." },
            { question: "According to Maria, what is the most important factor for a growing company?", answer: "Team autonomy." }
        ]
    }
};