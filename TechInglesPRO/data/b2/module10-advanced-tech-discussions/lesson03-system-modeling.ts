import { Lesson } from "../../../types"

export const lesson03: Lesson = {
  title: "System Modeling & Simulation",
  grammar: {
    title: "Conditional Type 2 (Hypotheticals)",
    explanation:
      "Se usa para hablar de situaciones hipotéticas o irreales en el presente o futuro. Es perfecto para discutir los resultados de una simulación.\n\nEstructura: **If + Past Simple, ... would + [base verb]**.",
    examples: [
      "If we **had** more servers, we **would handle** the traffic easily.",
      "What **would happen** if the database **went** offline?",
      "If the simulation **were** accurate, we **would see** a bottleneck in this service.",
    ],
    commonMistakes: [
      {
        incorrect:
          "If we would have more servers, we would handle the traffic.",
        correct: "If we had more servers, we would handle the traffic.",
        explanation:
          "In the 'if' clause of a second conditional, use the Past Simple ('had'), not 'would have'.",
      },
      {
        incorrect: "If the simulation was accurate, we would see a bottleneck.",
        correct: "If the simulation were accurate, we would see a bottleneck.",
        explanation:
          "In formal and correct grammar for second conditionals, it is common to use 'were' instead of 'was' for all subjects (I, he, she, it). This is called the subjunctive mood.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "What ___ if the database ___ offline?",
      options: ["would happen/went", "happens/would go", "will happen/goes"],
      answer: "would happen/went",
    },
  },
  vocabulary: [
    {
      item: "simulation",
      explanation:
        "Una imitación de un proceso o sistema del mundo real a lo largo del tiempo.",
      example:
        "We are running a simulation to test the system under high load.",
    },
    {
      item: "model",
      explanation:
        "Una representación simplificada de un sistema o proceso para entenderlo o predecir su comportamiento.",
      example: "We built a mathematical model of our user traffic.",
    },
    {
      item: "variable",
      explanation: "Un factor que puede cambiar en una simulación.",
      example: "Latency is a key variable in our network simulation.",
    },
    {
      item: "scenario",
      explanation: "Una descripción de un posible curso de eventos.",
      example: "Let's simulate a worst-case scenario.",
    },
    {
      item: "forecast",
      explanation: "Predecir o estimar un evento futuro.",
      example: "The simulation helps us forecast future server costs.",
    },
    {
      item: "Could you repeat that hypothetical?",
      explanation:
        "Pide que repitan un escenario hipotético que no entendiste.",
      example: "Sorry, I didn't follow. Could you repeat that hypothetical?",
    },
    {
      item: "Could you spell that?",
      explanation: "Pide que deletreen un término de modelado.",
      example:
        "A: 'We're using a 'Monte Carlo' simulation.' B: 'Could you spell that?'",
    },
    {
      item: "What does 'forecast' mean?",
      explanation: "Pide el significado de un término de simulación.",
      example: "What's the difference between a 'forecast' and a 'prediction'?",
    },
  ],
  scenario:
    "Estás discutiendo los resultados de una simulación de carga con tu equipo. Explica qué pasaría si el tráfico de usuarios se duplicara inesperadamente.",
  speaking:
    "According to the simulation, if our user traffic doubled overnight, our current architecture would experience significant latency issues. We would need to scale up our servers.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "run through",
      explanation: "Revisar o ejecutar una prueba o simulación.",
      example: "Let's run through the simulation one more time.",
    },
    {
      item: "stress test",
      explanation:
        "Someter un sistema a una carga de trabajo extrema para ver cómo se comporta.",
      example: "We need to stress test the application before the launch.",
    },
    {
      item: "end up",
      explanation:
        "Reach a final outcome, often unexpectedly (with doing/at/somewhere).",
      example:
        "We ended up rewriting the entire algorithm to solve the performance issue.",
    },
    {
      item: "make up for",
      explanation:
        "Compensate for or offset a negative effect with a positive one.",
      example:
        "The optimized caching makes up for the additional memory consumption.",
    },
  ],
  compoundWords: [
    {
      item: "load testing",
      explanation:
        "El proceso de poner una demanda en un sistema para medir su respuesta.",
      example: "Load testing is a critical part of our release cycle.",
    },
    {
      item: "worst-case scenario",
      explanation: "La peor situación posible que se puede prever.",
      example:
        "The simulation shows that in a worst-case scenario, the database would crash.",
    },
  ],

  functionalChunks: {
    title: "Professional Decision-Making Expressions",
    chunks: [
      {
        chunk: "I'll take you up on that",
        usage:
          "Accept an offer or suggestion in a professional context (formal agreement to proposals or offers) - example: '**I'll take you up on that** simulation proposal. Let's schedule the analysis session.'",
      },
    ],
  },
    didYouKnow: "'Monte Carlo simulations' are a type of computational algorithm that rely on repeated random sampling to obtain numerical results. They are often used in finance, engineering, and science to model systems with a lot of uncertainty. The name comes from the famous casino in Monaco. American English (California) Jessica, Data Scientist from San Francisco https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l03_accent_us.mp3 So, the model predicts that if we doubled the number of users, our response time would increase by 50%. We need to simulate that scenario.",
};
