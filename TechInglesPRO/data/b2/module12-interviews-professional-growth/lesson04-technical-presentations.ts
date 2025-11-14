import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "Structuring Long-Form Technical Presentations",
    grammar: {
        title: "Signposting Language & Discourse Markers",
        explanation: "To guide your audience through a long presentation, use 'signposting' language. These are words and phrases that signal what you are going to do next, connecting your ideas logically.\n\n- **Introduction**: 'Today, I'm going to talk about...'\n- **Structuring**: 'I've divided my presentation into three parts. First,... Second,... Finally,...'\n- **Transitioning**: 'This brings me to my next point, which is...'\n- **Summarizing**: 'To sum up,...', 'In conclusion,...'",
        examples: [
            "**Today, I'd like to give you an overview of** our new architecture.",
            "**Let's start by looking at** the problem we were trying to solve.",
            "**Moving on to the implementation details**, we chose to use...",
            "**To recap**, the main benefits are improved performance and scalability."
        ],
        commonMistakes: [
            {
                incorrect: "Now I speak about the implementation.",
                correct: "Now, let's move on to the implementation. / This brings me to the implementation.",
                explanation: "Using transition phrases like 'let's move on to' or 'this brings me to' is a much smoother and more professional way to guide your audience than simply stating 'Now I speak about...'"
            },
            {
                incorrect: "So, the finish of my presentation is...",
                correct: "To sum up... / In conclusion...",
                explanation: "Use standard summarizing phrases like 'To sum up', 'To recap', or 'In conclusion' to signal the end of your presentation."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___, the main benefits are improved performance and scalability.",
            options: ["To start", "To recap", "Let's move on"],
            answer: "To recap"
        }
    },
    vocabulary: [
        { item: "agenda", explanation: "A list of items to be discussed or covered in a presentation.", example: "Let me quickly go over the agenda for today's talk." },
        { item: "overview", explanation: "A general summary of a subject.", example: "I'll start with a high-level overview." },
        { item: "transition", explanation: "The process of changing from one point or subject to another.", example: "A smooth transition between topics is important for a good presentation." },
        { item: "key takeaway", explanation: "(Recycled) The most important point that the audience should remember.", example: "The key takeaway is that this new approach will save us a lot of time." },
        { item: "Q&A (Questions and Answers)", explanation: "A period at the end of a presentation for the audience to ask questions.", example: "We'll have some time for a Q&A at the end." },
        { item: "slide deck", explanation: "The set of slides used for a presentation.", example: "I will share the slide deck after the presentation." },
    ],
    scenario: "You are giving a 30-minute presentation at a tech conference about a complex project you led. Prepare a detailed outline for your talk, paying special attention to the signposting language you will use for your introduction, transitions between sections, and conclusion.",
    speaking: "Practice the introduction of your 30-minute tech talk. 'Good morning everyone. Today, I'm going to be talking about our journey to a microservices architecture. I've divided my presentation into three main parts. First, I'll discuss the challenges we faced with our monolith. Then, I'll walk you through our new architecture. And finally, I'll share some of the key lessons we learned along the way.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "go over", explanation: "(Recycled) To review or explain something.", example: "Let me go over the main points again." },
        { item: "wrap up", explanation: "(Recycled) To finish or conclude something.", example: "Let's wrap up with a summary of the key takeaways." }
    ],
    compoundWords: [
        { item: "public speaking", explanation: "The act of speaking in front of an audience.", example: "Public speaking can be nerve-wracking, but practice helps." }
    ],
    didYouKnow: "The 'Rule of Three' is a powerful principle in public speaking. People tend to remember things more easily when they are presented in groups of three. That's why many presentations are structured around three main points.",
    functionalChunks: {
        title: "Functional Chunks: Signposting a Presentation",
        chunks: [
            { chunk: "The purpose of my talk today is to...", usage: "To state your main objective at the beginning." },
            { chunk: "This is important because...", usage: "To explain the relevance of your topic to the audience." },
            { chunk: "So, that covers [Topic A]. Now, let's turn to [Topic B].", usage: "To make a clear transition between two points." },
            { chunk: "Does anyone have any questions on that before I move on?", usage: "To check for understanding before changing topics." },
            { chunk: "In conclusion, I'd like to leave you with this thought...", usage: "To end your presentation with a memorable final statement." }
        ]
    },
    readingActivity: {
        title: "Reading: A Presentation Outline",
        text: "**Topic**: Our Migration to a Serverless Architecture\n\n1.  **Introduction**: **Today, I'm going to talk about** our successful migration to a serverless architecture. I've divided my talk into three sections.\n\n2.  **Part 1: The Problem**: **First, let's look at** the challenges we had with our old server-based system, mainly scalability and cost.\n\n3.  **Part 2: The Solution**: **This brings me to my next point**, which is our new serverless architecture. I'll go over the key technologies we used.\n\n4.  **Part 3: The Results**: **Finally, I will share** the results, including a 40% cost reduction and improved performance.\n\n5.  **Conclusion**: **To sum up**, the migration was a huge success. The key takeaway is that serverless is a viable option for large-scale applications. Thank you. Now, I'm happy to answer any questions in the **Q&A**.",
        comprehensionQuestions: [
            { question: "How many parts is the presentation divided into?", answer: "Three parts." },
            { question: "What is the key takeaway of the presentation?", answer: "That serverless is a viable option for large-scale applications." }
        ]
    }
};