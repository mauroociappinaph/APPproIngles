import { Lesson } from '../../../../types';

export const lesson20: Lesson = {
    title: "Leadership & Conflict Resolution",
    grammar: {
        title: "Diplomatic & Persuasive Language",
        explanation: "To lead teams and resolve conflicts, use diplomatic language that focuses on shared goals and de-escalates tension. Frame decisions in a way that shows you have considered all perspectives.\n\n- **Acknowledge feelings**: 'I understand your concern about...'\n- **Reframe the problem**: 'It seems we have different priorities here. Let's find a solution that works for both.'\n- **Use inclusive language**: 'Let's work together...', 'What can we do to move forward?'\n- **State decisions clearly but politely**: 'After considering both options, I've decided that we will proceed with...'",
        examples: [
            "**I understand** your perspective on the API design, and **I appreciate** the points you've made.",
            "**It seems the core disagreement is about** performance versus readability. Let's explore the trade-offs.",
            "**My decision is to** go with Option A. **The rationale for this is** that it aligns better with our long-term goals.",
            "I'm going to **delegate** the frontend task to you, Maria, and the backend to you, Chen. **Let's sync up** tomorrow."
        ],
        commonMistakes: [
            {
                incorrect: "You are wrong. My idea is better.",
                correct: "I understand your perspective, but I see it a bit differently. My concern with that approach is...",
                explanation: "Direct confrontation escalates conflict. A diplomatic approach is to first acknowledge the other person's point of view before politely presenting your own as a different perspective, not a 'better' one."
            },
            {
                incorrect: "My decision is Option A because I'm the lead.",
                correct: "After weighing the pros and cons of both options, my decision is to go with Option A. The rationale is that it better aligns with our long-term scalability goals.",
                explanation: "Effective leadership is not about authority, but about clear and transparent reasoning. Always explain the 'why' behind your decisions to build trust and alignment."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ your perspective on the API design, and I appreciate the points you've made.",
            options: ["I understand", "You're wrong about", "I don't like"],
            answer: "I understand"
        }
    },
    vocabulary: [
        { item: "delegate", explanation: "To entrust a task or responsibility to another person.", example: "A good leader knows when to delegate." },
        { item: "motivate", explanation: "To give someone a reason for doing something.", example: "It's the team lead's job to motivate the team." },
        { item: "mediation", explanation: "Intervention in a dispute in order to resolve it.", example: "The manager's mediation helped us find a compromise." },
        { item: "alignment", explanation: "A state of agreement or cooperation.", example: "We need to ensure alignment between the frontend and backend teams." },
        { item: "multidisciplinary", explanation: "Involving several different subjects or areas of expertise.", example: "We work in a multidisciplinary team with designers, developers, and data scientists." },
        { item: "compromise", explanation: "An agreement in which each side makes concessions.", example: "We reached a compromise to resolve the conflict." },
    ],
    scenario: "Mediate a technical disagreement between a frontend developer and a backend developer regarding a change in an API contract. Your goal is to help them find a compromise that satisfies both the technical requirements and the project deadline.",
    speaking: "Role-play: You are a team lead. Two of your senior engineers have a strong disagreement. Start a mediation session. 'Okay, I can see you both feel strongly about this. Let's take a step back. John, could you first explain your position? Then, Sarah, you can explain yours. Our goal here is to find the best solution for the project.'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "step in", explanation: "To become involved in a difficult situation to help resolve it.", example: "The argument was getting unproductive, so the manager had to step in." },
        { item: "iron out", explanation: "To resolve minor problems or differences.", example: "Let's have a meeting to iron out the details of the API contract." }
    ],
    compoundWords: [
        { item: "decision-making", explanation: "The process of making important choices.", example: "Data should inform our decision-making process." },
        { item: "common ground", explanation: "A basis of mutual interest or agreement.", example: "Let's start by identifying the common ground we share." }
    ],
    didYouKnow: "A key skill in leadership is 'active listening'. This means not just hearing the words, but fully concentrating on what is being said to understand the complete message. It involves asking clarifying questions and summarizing what you've heard to confirm your understanding ('So, if I understand correctly, your main concern is...').",
    readingActivity: {
        title: "Reading: Mediating a Conflict",
        text: "Manager: 'Okay team, I had to step in. I can see you both have strong opinions.'\n\nDev A: 'My approach is better for performance.'\n\nDev B: 'But my approach is more maintainable!'\n\nManager: '**I understand** both perspectives. Performance and maintainability are both important. **It seems the core disagreement is about** our short-term goals versus our long-term goals. **Let's work together** to find a compromise. What if we implement Dev B's maintainable approach, but **delegate** a task to a junior developer to investigate performance optimizations for the next sprint?'",
        comprehensionQuestions: [
            { question: "What does the manager identify as the 'core disagreement'?", answer: "The conflict between short-term goals (performance) and long-term goals (maintainability)." },
            { question: "What compromise does the manager propose?", answer: "To implement the more maintainable approach now and delegate a task to investigate performance optimizations for the future." }
        ]
    }
};