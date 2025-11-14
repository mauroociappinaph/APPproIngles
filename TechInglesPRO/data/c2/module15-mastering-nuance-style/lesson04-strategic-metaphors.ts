import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "Strategic Metaphors in Tech & Business",
    difficulty: 'Advanced',
    grammar: {
        title: "Understanding & Using Metaphors",
        explanation: "Metaphors are not just literary devices; they are fundamental tools for thinking and communicating complex, abstract ideas. In tech and business, they simplify complex systems, create a shared understanding, and frame powerful arguments.",
        examples: [
            "Our high level of **technical debt** means that every new feature is built on a **shaky foundation**.",
            "Instead of focusing on competitors, we should be **building a moat** around our core product.",
            "The model started **hallucinating**, providing completely fabricated information."
        ],
        commonMistakes: [
            {
                incorrect: "We must pay our technical debt this week.",
                correct: "We must allocate resources to address (or pay down) our technical debt.",
                explanation: "Avoid using a metaphor too literally. 'Technical debt' is a concept, not a financial bill. You 'address', 'tackle', or 'pay down' technical debt."
            },
            {
                incorrect: "The cloud is in the sky.",
                correct: "Our data is stored in the cloud, which means it's on remote servers.",
                explanation: "While the metaphor evokes the sky, its technical meaning is a network of remote servers. Explaining the metaphor's meaning is key when communicating with non-technical audiences."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "When a startup is running out of money, it is running out of ___.",
            options: ["moat", "runway", "debt"],
            answer: "runway"
        }
    },
    vocabulary: [
        { item: "technical debt", explanation: "(Metaphor) The implied cost of rework caused by choosing an easy solution now instead of using a better approach that would take longer.", example: "Every 'quick fix' adds to our technical debt." },
        { item: "the cloud", explanation: "(Metaphor) A network of remote servers hosted on the Internet to store, manage, and process data, rather than a local server.", example: "We are migrating all our infrastructure to the cloud." },
        { item: "building a moat", explanation: "(Metaphor) Creating a strong, sustainable competitive advantage that protects a business from competitors, like a moat protects a castle.", example: "Our patent portfolio is a key part of building our moat." },
        { item: "runway", explanation: "(Metaphor) The amount of time a startup has until it runs out of money, assuming its current income and expenses.", example: "We have about 18 months of runway left." },
        { item: "pivot", explanation: "(Metaphor) A fundamental change in a company's business strategy, often after receiving feedback on its initial product.", example: "After the MVP launch, we had to pivot from a B2C to a B2B model." },
        { item: "unicorn", explanation: "(Metaphor) A privately held startup company valued at over $1 billion.", example: "She was an an early investor in several unicorn companies." },
        { item: "training a model", explanation: "(Metaphor) The process of 'teaching' an AI model by feeding it large amounts of data.", example: "Training this model took over a month on 1,000 GPUs." },
        { item: "AI hallucination", explanation: "(Metaphor) When an AI model generates factually incorrect or nonsensical information but presents it as if it were true.", example: "The chatbot's answer was a complete hallucination." },
        { item: "skin in the game", explanation: "(Metaphor) Having a personal risk (usually financial) in the outcome of an enterprise.", example: "Investors prefer founders who have significant skin in the game." },
    ],
    scenario: "You are in a strategic meeting. Explain to a non-technical stakeholder why you need to dedicate a full sprint to 'paying down technical debt'. Use the financial debt metaphor to explain the long-term consequences of not doing so.",
    speaking: "Explain a complex technical concept (like an API or a database index) to a non-technical person using a simple, original metaphor of your own.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [],
    didYouKnow: "The 'technical debt' metaphor was coined by Ward Cunningham (one of the authors of the Agile Manifesto). He explained that a little debt speeds up development, but you have to pay it back. If you don't, the 'interest' (the extra effort needed to make changes) can cripple the project.",
    functionalChunks: {
        title: "Functional Chunks: Explaining with Metaphors",
        chunks: [
            { chunk: "The best way to think about this is like...", usage: "To introduce a metaphor or analogy." },
            { chunk: "A good analogy for this is...", usage: "A more formal way to introduce a comparison." },
            { chunk: "Essentially, it's like [simple comparison].", usage: "To boil down a complex idea to a simple metaphor." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "A venture capitalist from Silicon Valley.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m15_l04_accent_us.mp3",
        transcript: "I'm not investing. The team has no skin in the game, the runway is too short, and they have no real moat to protect them from the big players."
      },
      {
        accent: "British English (UK)",
        speakerBio: "A senior engineer from London.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m15_l04_accent_uk.mp3",
        transcript: "We really must address this technical debt. The interest is compounding, and our velocity is grinding to a halt. It's becoming unmaintainable."
      },
      {
        accent: "German English (DE)",
        speakerBio: "An AI researcher from Berlin.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m15_l04_accent_de.mp3",
        transcript: "The model is not reliable. It is hallucinating facts. The training data must be improved to fix this."
      }
    ],
    readingActivity: {
        title: "Reading: A Memo to Investors",
        text: "After our initial product launch, the user feedback was not what we expected. We have made the difficult decision to **pivot**. Our original strategy isn't working.\n\nThis means our current **runway** is shorter than projected. However, by changing direction now, we believe we can build a stronger **moat** around our technology in the B2B space. We are confident this is the right move, and we, the founders, have significant **skin in the game** to see it through. This is not a failure; it is a necessary course correction on the path to becoming a **unicorn**.",
        comprehensionQuestions: [
            { question: "What is the company's big strategic change called in the text?", answer: "A pivot." },
            { question: "What metaphor is used to describe the time the company has until it runs out of money?", answer: "Runway." }
        ]
    }
};