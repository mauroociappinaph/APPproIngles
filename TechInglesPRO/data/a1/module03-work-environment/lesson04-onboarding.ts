import { Lesson } from '../../../types';

export const lesson04: Lesson = {
    title: "Onboarding New Team Members",
    grammar: {
        title: "Welcoming & Giving Simple Instructions",
        explanation: "Use friendly, welcoming phrases to greet new members. Use simple imperatives (the base form of the verb) to guide them through their first steps in a clear and direct way.",
        usage: "When a new person joins your team, use these friendly phrases and simple imperatives to make them feel welcome and guide them through their first setup tasks.",
        examples: [
            "**Welcome** to the team!", 
            "**Let me introduce** you to our project manager.",
            "First, **open** this guide.",
            "**Please set up** your accounts."
        ],
        commonMistakes: [
            {
                incorrect: "Please to set up your accounts.",
                correct: "Please set up your accounts.",
                explanation: "After 'please', use the base form of the verb (the imperative). Don't add 'to'."
            },
            {
                incorrect: "I introduce you to Sarah.",
                correct: "Let me introduce you to Sarah.",
                explanation: "'Let me introduce...' is the standard, polite phrase for making an introduction. Just saying 'I introduce...' sounds unnatural and too direct."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ to the team!",
            options: ["You welcome", "Welcoming", "Welcome"],
            answer: "Welcome"
        }
    },
    vocabulary: [
        { item: "onboarding", explanation: "The process of helping a new employee or user learn how to do their job or use a product.", example: "A good onboarding is important for new team members.", pronunciation: "/ˈɒnˌbɔːdɪŋ/" },
        { item: "welcome", explanation: "To greet someone in a polite or friendly way.", example: "Welcome to our team!", pronunciation: "/ˈwɛlkəm/" },
        { item: "introduce", explanation: "To tell someone another person's name the first time that they meet.", example: "Let me introduce you to Sarah, our designer.", pronunciation: "/ˌɪntrəˈdjuːs/" },
        { item: "guide", explanation: "A document that provides information or instructions.", example: "Here is the onboarding guide.", pronunciation: "/ɡaɪd/" },
        { item: "tool", explanation: "A piece of software or an application that helps you do your job.", example: "Slack is our main communication tool." },
        { item: "process", explanation: "A series of actions that you take to achieve a result.", example: "Let me explain the deployment process.", pronunciation: "/ˈproʊsɛs/" },
        { item: "setup", explanation: "The way in which things are organized or arranged; the process of making a system ready to use.", example: "The guide explains the initial setup for your computer." },
        { item: "account", explanation: "An arrangement with a company that allows you to use their services, like email or a software platform.", example: "You need to create an account for our project management tool.", pronunciation: "/əˈkaʊnt/" },
        { item: "access", explanation: "The right or opportunity to use or look at something.", example: "You will need access to our Git repository." },
        { item: "tooltip", explanation: "A small pop-up box with information that appears when you move your mouse over an icon or button.", example: "Good onboarding often uses tooltips to explain the UI." },
    ],
    scenario: "Welcoming a new developer to the team and guiding them through the initial setup process (e.g., accessing key documents, setting up accounts).",
    speaking: "Welcome aboard! I'm here to help you get started. First, let's set up your email. This guide explains the process step-by-step.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "set up", explanation: "To prepare a system or account for use.", example: "I need to set up my new laptop." },
        { item: "log in", explanation: "(Recycled) To access a system using your credentials.", example: "Use your new email to log in to Slack." },
    ],
    compoundWords: [
        { item: "onboarding process", explanation: "The process of integrating a new employee into an organization.", example: "Our onboarding process takes about a week." },
        { item: "welcome kit", explanation: "A package of items given to a new employee.", example: "The welcome kit includes a laptop, a headset, and some company merchandise." }
    ],
    didYouKnow: "For users, 'onboarding' is the process of guiding them the first time they use an application. Good user onboarding often includes a welcome screen, a short tutorial, and tooltips that explain different parts of the interface. The goal is to help the user understand the product's value quickly.",
    readingActivity: {
        title: "Reading: A Welcome Email",
        text: "Subject: Welcome to the Team!\n\nHi Alex,\n\n**Welcome aboard!** We are all happy to have you with us.\n\nTo get you started, here is a short guide. First, **please set up** your email account. The instructions are in the guide. Then, **log in** to Slack and **introduce** yourself in the #general channel.\n\nIf you have any questions, just ask me or anyone on the team. We're here to help!",
        comprehensionQuestions: [
            { question: "What is the first thing Alex needs to do?", answer: "Set up his email account." },
            { question: "Where should Alex introduce himself?", answer: "In the #general channel on Slack." }
        ]
    },
    functionalChunks: {
        title: "Functional Chunks: Welcoming a New Colleague",
        chunks: [
            { chunk: "Welcome aboard! / Welcome to the team!", usage: "To greet a new member." },
            { chunk: "We're happy to have you with us.", usage: "To express that you are pleased they have joined." },
            { chunk: "Let me show you around.", usage: "To offer a tour of the office or digital workspace." },
            { chunk: "Here is a guide to get you started.", usage: "To provide initial documentation." },
            { chunk: "If you have any questions, just ask.", usage: "To offer help and support." }
        ]
    }
};