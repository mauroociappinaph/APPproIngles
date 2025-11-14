import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "Presenting to the Whole Company (All-Hands)",
    grammar: {
        title: "Rhetoric for Broad Audiences",
        explanation: "When presenting to a large, diverse audience (like in a company 'all-hands' meeting), your language must be simple, engaging, and inspiring. Avoid technical jargon and focus on the 'why'.\n\n- **The Rule of Three**: Present key points in groups of three. 'Our goal is to be faster, more reliable, and more secure.'\n- **Analogies and Metaphors**: Use simple comparisons to explain complex ideas. 'Our new platform is the central nervous system for our data.'\n- **Call to Action**: End with a clear, inspiring message about what you want the audience to do or feel.",
        examples: [
            "Today, I want to talk about **three things**: where we've been, where we are now, and where we're going.",
            "Think of this new feature as a **superhighway for our users' data**.",
            "So I'm asking all of you to **embrace this change and help us build the future**."
        ],
        commonMistakes: [
            {
                incorrect: "Today I will talk about our project.",
                correct: "Today, I want to talk about three things: where we've been, where we are now, and where we're going.",
                explanation: "A simple statement is not engaging. Using the 'Rule of Three' creates a clear structure and hooks the audience's attention from the start."
            },
            {
                incorrect: "Our new platform uses a pub/sub model for data ingestion.",
                correct: "Think of this new feature as a superhighway for our users' data.",
                explanation: "Avoid technical jargon in a broad-audience presentation. Use a simple analogy or metaphor to convey the core concept in a way everyone can understand."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To explain a complex idea simply, you should use a(n) ___.",
            options: ["acronym", "analogy", "passive voice"],
            answer: "analogy"
        }
    },
    vocabulary: [
        { item: "audience", explanation: "(Recycled) The group of people you are addressing. In this context, a large and non-technical one.", example: "You must tailor your message to the audience." },
        { item: "all-hands meeting", explanation: "A meeting that the entire company is expected to attend.", example: "The CEO will present the new company vision at the all-hands meeting." },
        { item: "cross-functional", explanation: "(Recycled) Relating to or involving people from different functional areas of a company.", example: "This is a major cross-functional initiative." },
        { item: "alignment", explanation: "(Recycled) A state of agreement and cooperation.", example: "The purpose of this presentation is to ensure company-wide alignment." },
        { item: "Could you repeat the call to action?", explanation: "Pide que repitan la conclusión o el siguiente paso de una presentación a toda la empresa.", example: "Could you repeat the call to action for the sales team?" },
        { item: "Could you spell 'alignment'?", explanation: "Pide que deletreen un término clave de negocio.", example: "Could you spell 'alignment'?" },
        { item: "What does 'all-hands' mean?", explanation: "Pide una aclaración del tipo de reunión.", example: "I'm new here. What does an 'all-hands' meeting mean?" }
    ],
    scenario: "You are the lead engineer for a major platform migration. You have five minutes at the company all-hands to explain what the project is, why it's important for everyone (not just engineers), and to get them excited about it.",
    speaking: "Good morning everyone. For the past six months, my team has been rebuilding the very foundation of our product. Think of it as upgrading the foundations of our house. It’s not a visible change, but it will make everything we build on top of it stronger, faster, and more secure for our customers.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "rally around", explanation: "To come together in support of a person, idea, or cause.", example: "We need the whole company to rally around this new vision." },
        { item: "get behind", explanation: "To support an idea or project.", example: "I hope everyone can get behind this initiative." }
    ],
    compoundWords: [
        { item: "company culture", explanation: "The shared values, attitudes, and practices that characterize an organization.", example: "This project is a big shift in our company culture." },
        { item: "town hall", explanation: "Another name for a company-wide 'all-hands meeting'.", example: "There will be a Q&A session at the end of the town hall." }
    ],
    didYouKnow: "The term 'All-Hands Meeting' comes from the naval expression 'all hands on deck', which is an order for all sailors to come to the deck of the ship, usually in an emergency or for an important announcement. In a corporate context, it signifies a meeting for everyone in the company.",
    readingActivity: {
        title: "Reading: All-Hands Presentation Script",
        text: "**Presenter**: 'Good morning, everyone. I'm here today to talk about Project Phoenix. This is a major cross-functional initiative that affects all of us.'\n\n'So, what is it? Think of our current platform as a city with old, narrow roads. It works, but there are traffic jams. Project Phoenix is like building a new, modern superhighway. It's a huge infrastructure project.'\n\n'Why is this important? For three reasons: speed, scalability, and security. A faster platform means happier customers. A more scalable platform means we can grow. And a more secure platform means we protect our users' trust.'\n\n'This is a huge undertaking, and we need the entire company to rally around it. Let's work together to build our future. Thank you.'",
        comprehensionQuestions: [
            { question: "What analogy does the presenter use to explain Project Phoenix?", answer: "Building a new, modern superhighway to replace old, narrow roads." },
            { question: "What are the three reasons the presenter gives for why the project is important (the 'Rule of Three')?", answer: "Speed, scalability, and security." }
        ]
    }
};