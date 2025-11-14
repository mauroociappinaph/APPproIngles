import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Tech Sales & International Product Demos",
    grammar: {
        title: "Persuasive Language & Benefit-Oriented Framing",
        explanation: "Focus on framing features as benefits for the client. Use persuasive language, rhetorical questions, and the 'problem-solution' framework.\n\n- Instead of saying 'Our feature uses AI', say '**Our AI-powered feature helps you reduce costs by 30%**.'\n- 'So, what does this mean for your team? **It means less time spent on manual tasks and more time on innovation.**'",
        examples: [
            "Our platform **enables your team to** deploy twice as fast.",
            "By automating these tasks, you **will free up** valuable engineering resources.",
            "What if you **could cut** your infrastructure costs in half?"
        ],
        commonMistakes: [
            {
                incorrect: "Our platform has a feature that enables your team to deploy faster.",
                correct: "Our platform enables your team to deploy twice as fast.",
                explanation: "Be direct and active. Instead of saying 'it has a feature that does X', say 'it does X'. Quantifying the benefit ('twice as fast') is also more persuasive."
            },
            {
                incorrect: "By automating these tasks, you will can free up resources.",
                correct: "By automating these tasks, you will free up valuable engineering resources.",
                explanation: "Do not use two modal verbs together ('will can'). Also, being specific about the benefit ('valuable engineering resources') is more impactful."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "By automating these tasks, you ___ valuable engineering resources.",
            options: ["can to free up", "will free up", "will can free up"],
            answer: "will free up"
        }
    },
    vocabulary: [
        { item: "pitch", explanation: "A presentation in which you try to persuade someone to buy your product or invest in your company.", example: "He gave a very convincing pitch to the client." },
        { item: "campaign", explanation: "A planned series of activities to achieve a business goal, such as a sales or marketing campaign.", example: "We are launching a new sales campaign next month." },
        { item: "ROI (Return on Investment)", explanation: "(Recycled) A measure of the profitability of an investment.", example: "We need to show the client a clear ROI." },
        { item: "benefit", explanation: "An advantage or profit gained from something.", example: "Focus on the benefits, not just the features." },
        { item: "price", explanation: "The amount of money expected, required, or given in payment for something.", example: "We can discuss the price after the demo." },
        { item: "client", explanation: "A person or organization using the services of a professional person or company.", example: "Our biggest client is in the financial sector." },
        { item: "negotiation", explanation: "(Recycled) Discussion aimed at reaching an agreement.", example: "The final price is subject to negotiation." },
    ],
    scenario: "You are a sales engineer giving a live product demo to a potential international client. You must highlight the features that solve their specific pain points and persuade them of the product's value.",
    speaking: "Prepare a 30-second 'elevator pitch' for a new software product that automates bug detection.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "win over", explanation: "(Recycled) To persuade someone to support you.", example: "A great demo is the best way to win over a potential client." },
        { item: "close a deal", explanation: "To finalize a business agreement.", example: "After a long negotiation, we finally closed the deal." },
        { item: "follow up", explanation: "(Recycled) To contact someone again after a meeting or conversation.", example: "I will follow up with an email containing the proposal." }
    ],
    compoundWords: [
        { item: "sales pitch", explanation: "A talk or presentation that aims to persuade someone to buy something.", example: "I need to practice my sales pitch before the meeting." },
        { item: "pitch deck", explanation: "A brief presentation, often created using PowerPoint, Keynote, or Google Slides, used to provide a quick overview of your business plan.", example: "The pitch deck should be visual and to the point." },
    ],
    didYouKnow: "A common sales technique is 'SPIN Selling': Situation, Problem, Implication, Need-payoff. You ask questions to understand the client's Situation, identify their Problems, explore the Implications of those problems, and then show how your product meets their Needs (the Need-payoff).",
    functionalChunks: {
        title: "Functional Chunks: The Perfect Pitch",
        chunks: [
            { chunk: "I understand your main challenge is [problem].", usage: "To show you've listened and understand their pain point." },
            { chunk: "Our solution directly addresses this by...", usage: "To connect your product to their problem." },
            { chunk: "What this means for you is...", usage: "To translate a feature into a direct benefit for the client." },
            { chunk: "Unlike other solutions, we offer...", usage: "To highlight your unique selling proposition (USP)." },
            { chunk: "Do you have any questions about what you've seen so far?", usage: "To engage the client and check for understanding during a demo." }
        ]
    },
    readingActivity: {
        title: "Reading: A Sales Pitch Script",
        text: "**Sales Rep**: 'I understand your main challenge is the amount of time your engineers spend on manual testing. Is that correct?'\n\n**Client**: 'Yes, it's a huge drain on our resources.'\n\n**Sales Rep**: 'Our solution directly addresses this. Our AI-powered test suite can automate 80% of your manual testing. **What this means for you is** your engineers can get back to building new features, which directly impacts your revenue. Unlike other solutions, our AI learns from your code, so the tests get smarter over time.'\n\n**Client**: 'That sounds promising. How does it work?'\n\n**Sales Rep**: 'Great question. Let me show you a quick demo...'",
        comprehensionQuestions: [
            { question: "What is the client's main 'pain point' or challenge?", answer: "Their engineers spend too much time on manual testing." },
            { question: "How does the sales representative frame the solution as a benefit?", answer: "By saying it will allow their engineers to get back to building new features, which impacts revenue." }
        ]
    }
};