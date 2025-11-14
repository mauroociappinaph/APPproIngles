import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "System Modeling & Simulation",
    grammar: {
        title: "Conditional Type 2 (Hypotheticals)",
        explanation: "Se usa para hablar de situaciones hipotéticas o irreales en el presente o futuro. Es perfecto para discutir los resultados de una simulación.\n\nEstructura: **If + Past Simple, ... would + [base verb]**.",
        examples: [
            "If we **had** more servers, we **would handle** the traffic easily.",
            "What **would happen** if the database **went** offline?",
            "If the simulation **were** accurate, we **would see** a bottleneck in this service."
        ],
        commonMistakes: [
            {
                incorrect: "If we would have more servers, we would handle the traffic.",
                correct: "If we had more servers, we would handle the traffic.",
                explanation: "In the 'if' clause of a second conditional, use the Past Simple ('had'), not 'would have'."
            },
            {
                incorrect: "If the simulation was accurate, we would see a bottleneck.",
                correct: "If the simulation were accurate, we would see a bottleneck.",
                explanation: "In formal and correct grammar for second conditionals, it is common to use 'were' instead of 'was' for all subjects (I, he, she, it). This is called the subjunctive mood."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "What ___ if the database ___ offline?",
            options: ["would happen/went", "happens/would go", "will happen/goes"],
            answer: "would happen/went"
        }
    },
    vocabulary: [
        { item: "simulation", explanation: "Una imitación de un proceso o sistema del mundo real a lo largo del tiempo.", example: "We are running a simulation to test the system under high load." },
        { item: "model", explanation: "Una representación simplificada de un sistema o proceso para entenderlo o predecir su comportamiento.", example: "We built a mathematical model of our user traffic." },
        { item: "variable", explanation: "Un factor que puede cambiar en una simulación.", example: "Latency is a key variable in our network simulation." },
        { item: "scenario", explanation: "Una descripción de un posible curso de eventos.", example: "Let's simulate a worst-case scenario." },
        { item: "forecast", explanation: "Predecir o estimar un evento futuro.", example: "The simulation helps us forecast future server costs." },
        { item: "Could you repeat that hypothetical?", explanation: "Pide que repitan un escenario hipotético que no entendiste.", example: "Sorry, I didn't follow. Could you repeat that hypothetical?" },
        { item: "Could you spell that?", explanation: "Pide que deletreen un término de modelado.", example: "A: 'We're using a 'Monte Carlo' simulation.' B: 'Could you spell that?'" },
        { item: "What does 'forecast' mean?", explanation: "Pide el significado de un término de simulación.", example: "What's the difference between a 'forecast' and a 'prediction'?" }
    ],
    scenario: "Estás discutiendo los resultados de una simulación de carga con tu equipo. Explica qué pasaría si el tráfico de usuarios se duplicara inesperadamente.",
    speaking: "According to the simulation, if our user traffic doubled overnight, our current architecture would experience significant latency issues. We would need to scale up our servers.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "run through", explanation: "Revisar o ejecutar una prueba o simulación.", example: "Let's run through the simulation one more time." },
        { item: "stress test", explanation: "Someter un sistema a una carga de trabajo extrema para ver cómo se comporta.", example: "We need to stress test the application before the launch." }
    ],
    compoundWords: [
        { item: "load testing", explanation: "El proceso de poner una demanda en un sistema para medir su respuesta.", example: "Load testing is a critical part of our release cycle." },
        { item: "worst-case scenario", explanation: "La peor situación posible que se puede prever.", example: "The simulation shows that in a worst-case scenario, the database would crash." }
    ],
    didYouKnow: "'Monte Carlo simulations' are a type of computational algorithm that rely on repeated random sampling to obtain numerical results. They are often used in finance, engineering, and science to model systems with a lot of uncertainty. The name comes from the famous casino in Monaco.",
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Jessica, Data Scientist from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l03_accent_us.mp3",
        transcript: "So, the model predicts that if we doubled the number of users, our response time would increase by 50%. We need to simulate that scenario."
      },
      {
        accent: "British English (London)",
        speakerBio: "Tom, SRE from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l03_accent_uk.mp3",
        transcript: "Right, what would happen if the main database went down? According to the simulation, the failover system would kick in, but with increased latency."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Sabine, Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l03_accent_de.mp3",
        transcript: "If we had more servers, the simulation shows we would handle the load. I will run through the worst-case scenario again."
      }
    ],
    readingActivity: {
        title: "Reading: Simulation Analysis",
        text: "We ran a simulation to model system performance under extreme load. The main variable was the number of concurrent users.\n\n**Scenario 1**: 10,000 users. The system performed well.\n\n**Scenario 2**: 50,000 users. The response time increased, but was acceptable.\n\n**Scenario 3**: 100,000 users. This is a hypothetical scenario. If we **had** 100,000 concurrent users, the database connection pool **would be** the main bottleneck. The model forecasts that the system **would crash**.\n\n**Conclusion**: What **would we do** if we **experienced** a sudden traffic spike? The simulation shows we are not prepared. We would need a more robust database strategy.",
        comprehensionQuestions: [
            { question: "What would be the main bottleneck with 100,000 users?", answer: "The database connection pool." },
            { question: "What does the simulation show about the team's preparedness for a sudden traffic spike?", answer: "It shows they are not prepared." }
        ]
    }
};