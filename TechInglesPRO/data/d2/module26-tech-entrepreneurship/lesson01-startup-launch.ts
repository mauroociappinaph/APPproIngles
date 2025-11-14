import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "Startup Launch & Funding Strategy",
    grammar: {
        title: "Pitching & Persuasive Language",
        explanation: "When pitching a startup, use persuasive, confident language that tells a compelling story. Frame your project using the 'Problem-Solution' or 'Visionary' frameworks.\n\n- **Problem-Solution**: 'The market is struggling with [Problem]. Our solution [Product] solves this by...'\n- **Visionary**: 'Imagine a world where... We are building that future.'\n- **Call to Action**: Clearly state what you are asking for. 'We are seeking $500k in seed funding.'",
        examples: [
            "Our mission is to **revolutionize** the way people work.",
            "This is not just a feature; it's a **game-changer** for the industry.",
            "We are asking for a **$1 million investment** to capture the market."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To get funding, you need to be clear about your 'ask'. For example: 'We are seeking $500k in ___ funding.'",
            options: ["final", "seed", "test"],
            answer: "seed"
        }
    },
    vocabulary: [
        { item: "startup", explanation: "A young company founded to develop a unique product or service.", example: "He left his corporate job to join a tech startup." },
        { item: "pitch deck", explanation: "A brief presentation that provides an overview of your business plan.", example: "Our pitch deck has 10 slides and covers the problem, solution, and market size." },
        { item: "venture capital (VC)", explanation: "A form of private equity financing that is provided by venture capital firms to startups.", example: "We are trying to raise a Series A round from a top-tier venture capital firm." },
        { item: "seed funding", explanation: "The first official money that a business venture raises.", example: "We need to secure seed funding to build our MVP." },
        { item: "MVP (Minimum Viable Product)", explanation: "(Recycled) A version of a product with just enough features to be usable by early customers.", example: "The goal is to launch the MVP in three months." },
        { item: "go-to-market strategy", explanation: "An action plan that specifies how a company will reach target customers and achieve competitive advantage.", example: "What's your go-to-market strategy for the US market?" }
    ],
    scenario: "You are the founder of a new tech startup. Prepare and practice your 3-minute 'elevator pitch' for a potential investor. Clearly define the problem, your solution, your target market, and your 'ask' (what you need funding for).",
    speaking: "Role-play the Q&A session after your pitch. An investor asks, 'How will you acquire your first 1,000 customers?'. Explain your go-to-market strategy.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "scale up", explanation: "To increase the size or scale of an operation.", example: "We need the funding to scale up our engineering team." }
    ],
    compoundWords: [
        { item: "target market", explanation: "The specific group of consumers that a company aims to sell its products to.", example: "Our target market is small to medium-sized businesses." },
    ],
    didYouKnow: "In startup culture, the different stages of funding are often called 'rounds' (Seed, Series A, Series B, etc.). Each round represents a new stage of growth for the company and typically involves a higher valuation.",
    readingActivity: {
        title: "Reading: An Investor Pitch",
        text: "Founder: 'Good morning. For years, freelance developers have struggled to manage their finances. Our solution, 'FinDev', is an all-in-one platform for invoicing, taxes, and project management. We launched our MVP three months ago and already have 500 paying users with zero marketing spend. Our go-to-market strategy is to partner with developer communities. We are seeking $500,000 in seed funding to scale up our team and capture the market.'",
        comprehensionQuestions: [
            { question: "What problem is the startup solving?", answer: "Freelance developers struggle to manage their finances." },
            { question: "What is the 'ask' in this pitch?", answer: "$500,000 in seed funding." }
        ]
    }
};