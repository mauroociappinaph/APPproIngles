import { Lesson } from "../../../types"

export const lesson01: Lesson = {
  title: "Architecture Trade-offs",
  grammar: {
    title: "Comparatives, Superlatives & Defining Relative Clauses",
    explanation:
      "Use comparatives and superlatives to compare options. Use defining relative clauses (with `that`, `which`, `who`) to give essential information about what you're talking about.\n\n- **Comparatives**: 'bigger', 'more complex'.\n- **Superlatives**: 'the biggest', 'the most complex'.\n- **Defining Relative Clauses**: Provides essential information. No commas.",
    examples: [
      "Using microservices is **more scalable** than a monolith.",
      "This is the **fastest** database for this use case.",
      "The architecture **that we choose now** will affect us for years to come.",
      "A developer **who understands scalability** is essential for this project.",
      "**Predominantly** cloud-based systems offer better scalability than traditional on-premise solutions.",
      "Our user base is **predominantly** mobile-first, which influences our architectural decisions.",
    ],
    commonMistakes: [
      {
        incorrect: "This is the more fast database.",
        correct: "This is the fastest database.",
        explanation:
          "For short adjectives like 'fast', the superlative is formed with '-est', not 'more'.",
      },
      {
        incorrect: "A developer which understands scalability is essential.",
        correct: "A developer who understands scalability is essential.",
        explanation:
          "When referring to people, use the relative pronoun 'who' (or 'that'). 'Which' is used for things.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "A developer ___ understands scalability is essential for this project.",
      options: ["which", "who", "what"],
      answer: "who",
    },
  },
  vocabulary: [
    {
      item: "scalability",
      explanation:
        "La capacidad de un sistema para manejar una cantidad creciente de trabajo.",
      example: "Scalability is a key requirement for this project.",
    },
    {
      item: "latency",
      explanation:
        "El retraso o tiempo que tarda en transferirse un paquete de datos.",
      example: "We need to reduce the API latency.",
    },
    {
      item: "redundancy",
      explanation:
        "La duplicación de componentes críticos de un sistema para aumentar la fiabilidad.",
      example: "We have a redundancy system for our database.",
    },
    {
      item: "maintainability",
      explanation:
        "La facilidad con la que un sistema de software puede ser modificado.",
      example: "Code readability is important for maintainability.",
    },
    {
      item: "rationale",
      explanation:
        "The set of reasons or logical basis for a course of action.",
      example:
        "Could you explain the rationale behind this architectural choice?",
    },
    {
      item: "assessment",
      explanation:
        "The evaluation or estimation of the nature, quality, or ability of someone or something.",
      example: "My assessment is that this approach is too risky.",
    },
    {
      item: "critique",
      explanation:
        "A detailed analysis and assessment of something, especially a literary, philosophical, or political theory.",
      example: "Please provide a constructive critique of the proposal.",
    },
    {
      item: "flaw",
      explanation:
        "A mark, fault, or other imperfection that mars a substance or object.",
      example:
        "The main flaw in this argument is that it ignores the security implications.",
    },
    {
      item: "trade-off",
      explanation:
        "(Recycled) A compromise where one quality is sacrificed for another.",
      example:
        "There is a trade-off between performance and development speed.",
    },
    {
      item: "predominantly",
      explanation: "Mainly or chiefly; for the most part.",
      example:
        "Our system is predominantly cloud-based, with only a few on-premise components.",
      pronunciation: "/prɪˈdɒmɪnəntli/",
    },
  ],
  scenario:
    "Discutir las ventajas y desventajas de usar una arquitectura de microservicios frente a un monolito.",
  speaking:
    "A monolithic architecture is simpler to develop initially, but a microservices approach is more scalable and flexible in the long term.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "scale up",
      explanation: "Aumentar la capacidad de un sistema.",
      example: "We need to scale up our servers to handle the traffic.",
    },
    {
      item: "roll out",
      explanation:
        "Lanzar o desplegar un nuevo producto o servicio gradualmente.",
      example:
        "We are going to roll out the new feature to 10% of users first.",
    },
    {
      item: "weigh up",
      explanation: "Considerar los pros y los contras de algo.",
      example: "We need to weigh up the benefits against the costs.",
    },
  ],
  compoundWords: [
    {
      item: "cloud provider",
      explanation:
        "Una empresa que ofrece servicios de computación en la nube (e.g., AWS, Azure, Google Cloud).",
      example: "Which cloud provider are we using?",
    },
    {
      item: "load balancer",
      explanation:
        "Un dispositivo que distribuye el tráfico de red entre varios servidores.",
      example:
        "The load balancer ensures that no single server is overwhelmed.",
    },
  ],
    didYouKnow: "The CAP Theorem is a famous trade-off in distributed systems. It states that a distributed database can only provide two of the following three guarantees: Consistency (every read receives the most recent write), Availability (every request receives a response), and Partition tolerance (the system continues to operate despite network failures). You have to choose which two are most important for your system. Functional Chunks: Formal Debate & Critique We implemented this framework because it improves scalability. To justify a technical choice by stating its benefit.",
};
