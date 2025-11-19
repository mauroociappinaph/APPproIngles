import { Lesson } from "@/types"

export const lesson06: Lesson = {
  title: "Introduction to Product & UX",
  grammar: {
    title: "Describing, Comparing & Giving Opinions",
    explanation:
      "To discuss product and UX, use comparatives to compare options ('Design A is **simpler** than Design B'), superlatives for the best option ('This is the **most intuitive** solution'), and phrases for giving opinions ('**In my opinion**...', '**I feel that**...').",
    examples: [
      "This interface is **more user-friendly** than the old one.",
      "That's the **easiest** way to solve the problem.",
      "**In my opinion**, we should prioritize the user experience.",
      "**I feel that** this design is too cluttered.",
    ],
    commonMistakes: [
      {
        incorrect: "This design is more simple than the other one.",
        correct: "This design is simpler than the other one.",
        explanation:
          "For short, one-syllable adjectives like 'simple' or 'clean', the comparative form is made by adding '-er' (simpler, cleaner).",
      },
      {
        incorrect: "From my opinion, we should choose Design A.",
        correct: "In my opinion, we should choose Design A.",
        explanation: "The correct preposition for this common phrase is 'In'.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "___ my opinion, we should prioritize the user experience.",
      options: ["In", "From", "For"],
      answer: "In",
    },
  },
  vocabulary: [
    {
      item: "user",
      explanation: "The person who uses a product or service.",
      example: "We need to understand our target user.",
      pronunciation: "/ˈjuːzər/",
    },
    {
      item: "feedback",
      explanation:
        "(Recycled) Information from users about their experience with a product.",
      example: "User feedback is essential for improvement.",
      pronunciation: "/ˈfiːdbæk/",
    },
    {
      item: "product",
      explanation: "The application, website, or service that is being built.",
      example: "The product needs a more intuitive design.",
      pronunciation: "/ˈprɒdʌkt/",
    },
    {
      item: "interface (UI)",
      explanation:
        "The visual part of an application that the user interacts with.",
      example: "The user interface should be clean and simple.",
      pronunciation: "/ˈɪntərfeɪs/",
    },
    {
      item: "design",
      explanation:
        "The plan or concept for how something is made or how it works.",
      example: "The design of the new feature is complete.",
      pronunciation: "/dɪˈzaɪn/",
    },
    {
      item: "UX (User Experience)",
      explanation:
        "The overall experience a user has when interacting with a product.",
      example: "Good UX makes a product easy and enjoyable to use.",
    },
    {
      item: "usability",
      explanation: "How easy a product is to use.",
      example: "We are conducting tests to evaluate the product's usability.",
    },
    {
      item: "intuitive",
      explanation: "Easy to use and understand without needing instructions.",
      example: "The best interfaces are intuitive.",
    },
    {
      item: "overall",
      explanation:
        "(Adjective) The total or final impression; the 'big picture'. In UX, it refers to the complete experience a user has, considering all parts of the product together.",
      example:
        "The overall user experience is more important than any single feature.",
    },
    {
      item: "enjoyable",
      explanation: "(Adjective) Giving delight or pleasure.",
      example: "The goal is to make the process not just easy, but enjoyable.",
    },
    {
      item: "cluttered",
      explanation:
        "(Adjective) Crowded and untidy, like a messy desk. A cluttered interface is visually noisy and makes it hard to find what you need.",
      example: "The old dashboard was too cluttered, so we simplified it.",
    },
    {
      item: "crowded",
      explanation:
        "(Adjective) Full of things, leaving little space. A crowded interface has too many elements close together, making it difficult to read and use.",
      example: "The navigation bar is too crowded with icons.",
      pronunciation: "/ˈkraʊdɪd/",
    },
    {
      item: "untidy",
      explanation:
        "(Adjective) Not arranged neatly and in order; messy. An untidy design might have inconsistent spacing or alignment.",
      example:
        "The layout looks untidy; we should use a grid system to organize it.",
      pronunciation: "/ʌnˈtaɪdi/",
    },
    {
      item: "suitable",
      explanation: "(Adjective) Right or appropriate for a particular purpose.",
      example: "We need to find a suitable icon for the 'save' action.",
    },
    {
      item: "steering wheel",
      explanation:
        "The wheel that a driver rotates to steer a vehicle. Used in analogies to talk about control and usability.",
      example:
        "A beautiful UI with bad UX is like a car with the steering wheel in the back seat.",
    },
  ],
  scenario:
    "Comparing two different designs for a new feature and justifying your preference in a team meeting.",
  speaking:
    "Role-play: Design A is simpler, but Design B has more features. Explain which one you think is better and why.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "try out",
      explanation: "To test something to see if it is suitable or effective.",
      example: "Let's try out this new design with some users.",
    },
    {
      item: "go with",
      explanation: "To choose or accept a particular option.",
      example: "After the debate, we decided to go with the simpler design.",
    },
  ],
  compoundWords: [
    {
      item: "user feedback",
      explanation: "Feedback collected from users.",
      example: "We need to analyze the user feedback from the survey.",
    },
    {
      item: "design decision",
      explanation: "A choice made during the design process.",
      example:
        "That was a difficult design decision, but it improved usability.",
    },
  ],
  didYouKnow:
    "UI and UX are related but different. UI (User Interface) is about the look and feel—the buttons, the colors, the layout. UX (User Experience) is about the overall feeling of using the product—is it easy? Is it logical? A beautiful UI with bad UX is like a beautiful car with the steering wheel in the back seat.",
  functionalChunks: {
    title: "Functional Chunks: Discussing UX/UI",
    chunks: [
      {
        chunk: "In my opinion...",
        usage: "To give your personal view on a design choice.",
      },
      {
        chunk: "From a user's perspective...",
        usage: "To focus the argument on the user experience.",
      },
      {
        chunk:
          "On one hand, [Design A] is simpler. On the other hand, [Design B]...",
        usage: "To compare the pros and cons of two options.",
      },
      {
        chunk: "I'm concerned about the usability of...",
        usage: "To express a worry about how easy something is to use.",
      },
      {
        chunk: "The key advantage of this design is...",
        usage: "To highlight the main benefit of a particular choice.",
      },
    ],
  },
  readingActivity: {
    title: "Reading: A Design Review Email",
    text: "Hi Team,\n\nI've reviewed the two proposed designs for the new dashboard.\n\nDesign A is cleaner and more intuitive. From a new user's perspective, it would be much easier to understand. \n\nDesign B, on the other hand, contains more information, but I'm concerned about the usability. I feel that the interface is too cluttered. \n\nIn my opinion, we should go with Design A. It provides a better overall user experience, which is our top priority.",
    comprehensionQuestions: [
      { question: "Which design does the writer prefer?", answer: "Design A." },
      {
        question: "What is the writer's main concern about Design B?",
        answer: "That the interface is too cluttered and has poor usability.",
      },
    ],
  },
  listeningActivity: {
    title: "Listening: A Product Meeting",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m08_l06_listening.mp3",
    transcript:
      "Okay team, let's decide. In my opinion, the first design is better. It's more intuitive for the user. The second design has more features, but I think the user experience is worse. What are your thoughts?",
    comprehensionQuestions: [
      {
        question: "Why does the speaker prefer the first design?",
        answer: "Because it's more intuitive for the user.",
      },
      {
        question:
          "What is the problem with the second design, according to the speaker?",
        answer:
          "The user experience is worse, even though it has more features.",
      },
    ],
  },
}
