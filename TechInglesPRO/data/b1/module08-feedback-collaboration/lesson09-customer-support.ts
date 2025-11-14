import { Lesson } from '../../../../types';

export const lesson09: Lesson = {
    title: "Customer Support & Ticket Resolution",
    grammar: {
        title: "Polite Requests & Troubleshooting Steps",
        explanation: "In customer support, use polite language with modals ('Could you please...') for requests and clear imperatives for instructions. This maintains a professional and helpful tone.\n\n- **Polite Requests**: 'Could you please provide a screenshot?'\n- **Troubleshooting Steps**: 'First, clear your cache. Then, restart the browser.'",
        examples: [
            "**Could you please** tell me which browser you are using?",
            "**First, try to** log out and log back in.",
            "**Please verify** that you are on the latest version of the application."
        ],
        commonMistakes: [
            {
                incorrect: "Give me your browser version.",
                correct: "Could you please tell me which browser version you are using?",
                explanation: "Direct commands sound rude to customers. Always use polite request forms like 'Could you please...' to ask for information."
            },
            {
                incorrect: "You should to clear your cache.",
                correct: "Please try clearing your cache.",
                explanation: "When giving instructions, 'Please try' followed by a gerund (-ing form) is a common and polite way to suggest a troubleshooting step."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ you please tell me which browser you are using?",
            options: ["Do", "Can", "Could"],
            answer: "Could"
        }
    },
    vocabulary: [
        { item: "support", explanation: "Technical help provided to a customer.", example: "Please contact our support team." },
        { item: "customer", explanation: "A person who buys goods or services from a company.", example: "Our customers are our top priority." },
        { item: "solve", explanation: "To find a solution to a problem.", example: "I need to solve this customer's issue." },
        { item: "request", explanation: "The act of asking for something.", example: "We have a high volume of support requests today." },
        { item: "satisfaction", explanation: "The feeling of pleasure that you get when you receive something you wanted.", example: "Customer satisfaction is our main goal." },
        { item: "troubleshooting", explanation: "The process of analyzing and solving a problem, often through a step-by-step process.", example: "The first step in troubleshooting is to understand the problem.", pronunciation: "/ˈtrʌblˌʃuːtɪŋ/" },
        { item: "escalate", explanation: "To transfer a support ticket to a higher tier of support with more expertise.", example: "If you can't solve the problem, you should escalate the ticket.", pronunciation: "/ˈɛskəleɪt/" },
        { item: "measurement", explanation: "The action of measuring something. In support, this often refers to KPIs like 'customer satisfaction' or 'response time'.", example: "Our main measurement of success is customer satisfaction.", pronunciation: "/ˈmɛʒərmənt/" },
        { item: "tier", explanation: "A level in a support system. 'Tier 1' is for basic issues, 'Tier 2' for more complex ones.", example: "This is a complex issue; we need to escalate it to Tier 2 support.", pronunciation: "/tɪər/" },
        { item: "ticket", explanation: "(Recycled) A formal record of a customer's issue.", example: "I have created a ticket for your request." },
        { item: "issue", explanation: "(Recycled) A problem.", example: "We are aware of this issue and are working on a fix." },
    ],
    scenario: "You are a support engineer. A customer from another country has submitted an urgent ticket because they cannot log in. Handle the ticket from the initial response to the final resolution.",
    speaking: "Role-play: A customer is frustrated. Respond to them politely. 'I understand your frustration, and I apologize for the inconvenience. Could you please help me by providing the error message you are seeing? I will do my best to solve this for you quickly.'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "get back to", explanation: "To contact someone again later.", example: "I will investigate this and get back to you as soon as possible." },
        { item: "follow up", explanation: "To continue communication about a previous issue.", example: "I'm following up on your support ticket from last week." },
        { item: "reach out", explanation: "To initiate communication with someone.", example: "Thank you for reaching out to our support team." }
    ],
    compoundWords: [
        { item: "support ticket", explanation: "The ticket that tracks a customer's support request.", example: "Your support ticket number is 12345." },
        { item: "customer satisfaction", explanation: "A measurement of how happy customers are with a company's products and services.", example: "We use surveys to measure customer satisfaction." }
    ],
    didYouKnow: "In IT support, issues are often categorized by tiers. 'Tier 1' support handles common, simple issues. If they can't solve it, they 'escalate' the ticket to 'Tier 2', which has more technical expertise. The most complex problems are escalated to 'Tier 3', which is often the core engineering team that built the product.",
    readingActivity: {
        title: "Reading: A Support Ticket Exchange",
        text: "**Customer**: I can't log in! This is urgent.\n\n**Support Agent**: Thank you for reaching out. I understand this is frustrating. To help me solve this, **could you please** tell me the error message you see?\n\n**Customer**: It says 'Invalid Credentials'.\n\n**Support Agent**: Thank you. That's helpful. **Please try** to reset your password. First, **go to** the login page. Then, **click** the 'Forgot Password' link. If that doesn't work, I will escalate this ticket to our Tier 2 team.",
        comprehensionQuestions: [
            { question: "What was the customer's initial problem?", answer: "They couldn't log in." },
            { question: "What was the first troubleshooting step the support agent suggested?", answer: "To try to reset the password." }
        ]
    },
    functionalChunks: {
        title: "Functional Chunks: Handling Support Tickets",
        chunks: [
            { chunk: "Thank you for reaching out. I'm happy to help.", usage: "A polite and professional opening." },
            { chunk: "I understand how frustrating that must be.", usage: "To show empathy for the customer's problem." },
            { chunk: "To help me investigate, could you please provide...?", usage: "To request more information needed to solve the issue." },
            { chunk: "I've escalated this issue to our engineering team.", usage: "To inform the customer that the problem requires more specialized help." },
            { chunk: "We've resolved the issue. Please let me know if you have any other questions.", usage: "To close the ticket after a successful resolution." }
        ]
    }
};