import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "Complex Presentations & Product Demos",
    grammar: {
        title: "Rhetoric & Persuasive Structures",
        explanation: "To deliver high-impact presentations, use advanced rhetorical structures to add emphasis and formality. This helps you guide the audience's focus and make your key points more memorable.\n\n- **Cleft Sentences**: To focus on one part of a sentence. 'The team needs innovation.' -> '**What the team needs is** innovation.' / '**It's innovation that** the team needs.'\n\n- **Inversion**: To add formal emphasis, especially with negative adverbs. 'We had never faced such a challenge.' -> '**Never had we faced** such a challenge.'\n\n- **Rhetorical Questions**: To engage the audience and lead them to a conclusion. 'Where do we see ourselves in five years?'",
        examples: [
            "**It is our unique value proposition that** differentiates us from the competition.",
            "**Never before has** our portfolio boasted such diversity.",
            "**What we must focus on is** not just features, but the story we tell.",
            "This is not just a leap; it’s a quantum jump. **But how do we get there?**"
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Complete the sentence using inversion: ___ faced such a challenge.",
            options: ["We had never", "Never we had", "Never had we"],
            answer: "Never had we"
        }
    },
    vocabulary: [
        { item: "demo script", explanation: "A planned narrative for a product demonstration.", example: "The demo script needs to follow a clear narrative arc." },
        { item: "showcase", explanation: "To exhibit or display something at its best.", example: "The event is a great opportunity to showcase our new technology." },
        { item: "launch", explanation: "The official start of a new product or service.", example: "The product launch will be live-streamed worldwide." },
        { item: "key differentiator", explanation: "A unique characteristic that separates your product from the competition.", example: "Our key differentiator is our AI-powered personalization engine." },
        { item: "call to action", explanation: "An instruction to the audience to provoke an immediate response.", example: "Every presentation should end with a clear call to action." },
        { item: "KPIs (Key Performance Indicators)", explanation: "Measurable values that demonstrate how effectively a company is achieving business objectives.", example: "Our demo must show how the product impacts key business KPIs." },
        { item: "objection management", explanation: "The process of anticipating and responding to a potential customer's concerns or objections.", example: "A good demo script includes a section on objection management for the Q&A." },
        { item: "value proposition", explanation: "(Recycled) The core value a product promises to deliver.", example: "The demo must clearly communicate our value proposition." }
    ],
    scenario: "You are launching a major new product. Prepare a demo script that includes clear calls to action and anticipates potential objections (objection management). Your goal is to prove how your product is a key differentiator in the market, directly impacting business KPIs.",
    speaking: "Simulate a live product demo where a technical glitch occurs. You need to handle the situation professionally, without losing the audience's confidence, and smoothly transition to a backup plan.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "walk through", explanation: "(Recycled) To guide someone through a process or step-by-step.", example: "I'm going to walk you through the three key features of our new platform." },
        { item: "roll out", explanation: "(Recycled) To launch a new product or service gradually.", example: "We will roll out the new version to all users after the launch event." }
    ],
    compoundWords: [
        { item: "stage presence", explanation: "(Recycled) The charisma and confidence to command an audience's attention.", example: "A great demo requires excellent stage presence." },
        { item: "live demo", explanation: "A demonstration performed in real-time in front of an audience.", example: "Live demos are risky but can be very powerful." }
    ],
    didYouKnow: "Steve Jobs was famous for his 'One more thing...' moment in presentations. After appearing to conclude, he would return to the stage to announce a surprise, groundbreaking product. This created incredible drama and made his launches legendary.",
    readingActivity: {
        title: "Reading: A Keynote Speech Excerpt",
        text: "Good morning. We are here today to talk about the future of productivity. For years, the industry has focused on adding more features. But we believe that's the wrong approach.\n\n**What we must focus on is** not more features, but less friction. **It is the seamless user experience that** will define the next generation of software.\n\n**Never before have** we had the technology to make this vision a reality. Let me walk you through what we've built. This is not just another app; it's a new way of working. Our key differentiator is our AI, which learns your workflow and automates the repetitive tasks. The call to action is simple: try it, and experience the future of productivity for yourself.",
        comprehensionQuestions: [
            { question: "What does the speaker use a cleft sentence to say the company must focus on?", answer: "Less friction ('What we must focus on is not more features, but less friction')." },
            { question: "What is the final call to action for the audience?", answer: "To try the product." }
        ]
    }
};