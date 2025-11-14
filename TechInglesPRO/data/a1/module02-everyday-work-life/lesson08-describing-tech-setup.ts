import { Lesson } from '../../../types';

export const lesson08: Lesson = {
    title: "Describing Your Tech Setup",
    grammar: {
        title: "Verb 'to have' & Demonstratives",
        explanation: "Use the verb **'to have'** to talk about possession. For 'he', 'she', 'it', use **'has'**. Use **demonstratives** (this, that, these, those) to point to specific objects.\n\n- **this** (singular, near): 'This is my keyboard.'\n- **that** (singular, far): 'That is the main server.'\n- **these** (plural, near): 'These are my monitors.'\n- **those** (plural, far): 'Those are the old computers.'",
        usage: "Use this grammar to describe your equipment and workspace. It's essential for asking for new equipment or explaining your setup to IT support.",
        examples: [
            "I **have** a new laptop.",
            "She **has** two monitors.",
            "**This** keyboard is ergonomic.",
            "**That** server is down.",
            "**These** headphones have a microphone.",
            "**Those** cables are for the old printer."
        ],
        commonMistakes: [
            {
                incorrect: "She have two monitors.",
                correct: "She has two monitors.",
                explanation: "For third-person singular (he, she, it), use 'has', not 'have'."
            },
            {
                incorrect: "This are my new headphones.",
                correct: "These are my new headphones.",
                explanation: "'This' is for a singular object that is near. 'These' is for plural objects that are near."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ headphones have a microphone.",
            options: ["This", "That", "These"],
            answer: "These"
        }
    },
    vocabulary: [
        { item: "have / has", explanation: "To possess, own, or hold.", example: "I have a mechanical keyboard.", pronunciation: "/hæv/ /hæz/" },
        { item: "hold", explanation: "To have or keep something. It can also mean to contain something.", example: "This variable holds the user's ID. The database holds all our data.", pronunciation: "/hoʊld/" },
        { item: "currently", explanation: "(Adverb) At the present time.", example: "This is the laptop I am currently using.", pronunciation: "/ˈkɜːrəntli/" },
        { item: "this / that", explanation: "Used to identify a specific singular object near you (this) or far from you (that).", example: "This is my mouse, and that is your mouse over there." },
        { item: "these / those", explanation: "Used to identify specific plural objects near you (these) or far from you (those).", example: "These are my new headphones, and those are my old ones." },
        { item: "monitor", explanation: "A screen used to display output from a computer.", example: "I need a second monitor." },
        { item: "keyboard", explanation: "A panel of keys for operating a computer.", example: "This keyboard is better for typing." },
        { item: "mouse", explanation: "A handheld pointing device.", example: "My mouse isn't working." },
        { item: "laptop", explanation: "A portable computer.", example: "My company gave me a new laptop." },
    ],
    scenario: "Describe your desk setup to a new colleague or to the IT department.",
    speaking: "I have two monitors on my desk. This one is my primary monitor. I also have an ergonomic keyboard and a wireless mouse. That is the old equipment over there.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "home office", explanation: "A space in your home used for work.", example: "I have a comfortable home office setup." }
    ],
    didYouKnow: "In user interface design, the item a user is currently interacting with is often referred to in the code as 'this'. For example, `this.onClick()` might refer to the specific button that was just clicked.",
    readingActivity: {
      title: "Reading: IT Support Request",
      text: "Subject: Problem with my keyboard\n\nHi IT Support,\n\nI **have** a problem with my equipment. **This** keyboard is not working correctly. I **have** a standard company laptop, but **this** is a special ergonomic keyboard.\n\nMy colleague Sarah **has** the same model, and her keyboard is fine. **These** new keyboards are very good, but mine **has** an issue.\n\nCan you please help me?\n\nThanks,\nJohn",
      comprehensionQuestions: [
        { question: "What is John's problem?", answer: "His keyboard is not working correctly." },
        { question: "What does his colleague Sarah have?", answer: "She has the same model of keyboard." }
      ]
    },
    functionalChunks: {
        title: "Functional Chunks: Talking about Equipment",
        chunks: [
            { chunk: "I have a problem with...", usage: "To report an issue with your equipment." },
            { chunk: "Can I have a new [mouse]?", usage: "To request a new piece of equipment." },
            { chunk: "What is this for?", usage: "To ask about the function of an object." }
        ]
    }
};