import { Lesson } from '@/types';

export const lesson18: Lesson = {
    title: "FinTech, Banking & Global Investments",
    grammar: {
        title: "Financial Report Writing & Proposal Language",
        explanation: "FinTech requires precise language for reporting and persuasive language for proposals. Use formal structures for reports and benefit-oriented language for pitching products.",
        examples: [
            "The Q3 report **indicates a 15% growth** in assets under management.",
            "Our proposal **outlines a strategy to diversify** the investment portfolio.",
            "This blockchain solution **will provide** unprecedented security and transparency for all transactions."
        ],
        commonMistakes: [
            {
                incorrect: "The report indicates a growth of 15%.",
                correct: "The report indicates a 15% growth.",
                explanation: "When a number and a noun are used to describe another noun, they form a compound adjective and the noun is singular (e.g., 'a 15 percent growth', not 'a growth of 15 percent'). This is more concise and standard in financial reporting."
            },
            {
                incorrect: "This will provides security.",
                correct: "This will provide security.",
                explanation: "After a modal verb like 'will', always use the base form of the verb ('provide'), not the third-person form ('provides')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "This blockchain solution ___ unprecedented security.",
            options: ["will provides", "is providing", "will provide"],
            answer: "will provide"
        }
    },
    vocabulary: [
        { item: "asset", explanation: "Property owned by a person or company, regarded as having value.", example: "The firm manages over $1 billion in digital assets." },
        { item: "dividend", explanation: "A sum of money paid regularly by a company to its shareholders out of its profits.", example: "The stock pays a healthy annual dividend." },
        { item: "portfolio", explanation: "A range of investments held by a person or organization.", example: "A diversified portfolio helps to mitigate risk." },
        { item: "trading", explanation: "The action of buying and selling goods, or in this context, financial assets.", example: "High-frequency trading algorithms can execute thousands of orders per second." },
        { item: "blockchain", explanation: "(Recycled) A decentralized digital ledger used to record transactions securely.", example: "We use blockchain to tokenize real estate assets." },
        { item: "KYC (Know Your Customer)", explanation: "The process of a business verifying the identity of its clients to prevent fraud.", example: "All new users must complete the KYC process." },
        { item: "ETF (Exchange-Traded Fund)", explanation: "A type of investment fund that is traded on a stock exchange.", example: "He invested in a Bitcoin ETF." },
        { item: "volatility", explanation: "Liability to change rapidly and unpredictably, especially for the worse.", example: "The cryptocurrency market is known for its high volatility." }
    ],
    scenario: "You are a FinTech entrepreneur pitching a new blockchain-based investment platform to the board of an international bank. Prepare your pitch, highlighting the security, transparency, and potential for new market access.",
    speaking: "Simulate a report for a global trading fund. 'For Q3, the portfolio saw a 5% increase, driven by our investment in emerging market ETFs. However, we must be cautious of market volatility. Our blockchain assets performed well, but we recommend diversifying to reduce risk.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "risk management", explanation: "The process of identifying, assessing, and controlling threats to an organization's capital and earnings.", example: "A robust risk management strategy is essential in trading." },
        { item: "due diligence", explanation: "An investigation of a business or person prior to signing a contract.", example: "We are conducting due diligence on the startup before the investment." }
    ],
    didYouKnow: "KYC (Know Your Customer) processes are a legal requirement for financial institutions to prevent money laundering and terrorism financing. In the FinTech world, this is often automated using AI to verify identity documents and check against international watchlists."
};
