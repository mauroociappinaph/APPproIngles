import { Lesson } from '../../../../types';

export const lesson11: Lesson = {
    title: "AgroTech & FoodTech Innovation",
    grammar: {
        title: "Reporting Data & Describing Processes",
        explanation: "To report on data from AgTech systems, use specific verbs and data-focused language ('The data shows a 15% increase...'). To describe technical instructions or processes, use the Present Simple Passive voice ('The crops are monitored...').",
        examples: [
            "The data from the soil sensors **indicates** a lower need for irrigation.",
            "Each step of the food chain **is recorded** on the blockchain.",
            "This **resulted in** a 20% higher crop yield.",
            "Traceability **is guaranteed** from harvest to the final consumer."
        ],
        commonMistakes: [
            {
                incorrect: "The data indicate a lower need...",
                correct: "The data indicates a lower need...",
                explanation: "In modern business and technical English, 'data' is most commonly treated as an uncountable noun, taking a singular verb ('indicates')."
            },
            {
                incorrect: "We guarantee traceability.",
                correct: "Traceability is guaranteed.",
                explanation: "When describing a feature or a process objectively, the passive voice is often more formal and appropriate. It focuses on the result (traceability) rather than who is doing the action."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Each step of the food chain ___ recorded on the blockchain.",
            options: ["is", "are", "have been"],
            answer: "is"
        }
    },
    vocabulary: [
        { item: "soil sensor", explanation: "A device embedded in the soil to measure content like moisture, nutrients, and temperature.", example: "The IoT soil sensors provide real-time data to optimize watering." },
        { item: "traceability", explanation: "The ability to track the journey of a food product through the supply chain. (Pronunciation: Stress on the '-BIL-' syllable).", example: "Blockchain provides immutable traceability for our products.", pronunciation: "/ˌtreɪsəˈbɪlɪti/" },
        { item: "blockchain", explanation: "A decentralized, distributed, and oftentimes public, digital ledger consisting of records called blocks. (Pronunciation: Stress on the first word, 'BLOCK').", example: "We use blockchain to ensure the integrity of the food chain data.", pronunciation: "/ˈblɒktʃeɪn/" },
        { item: "crop", explanation: "A cultivated plant that is grown as food, especially a grain, fruit, or vegetable.", example: "This year's crop was the most successful yet." },
        { item: "harvest", explanation: "The process or period of gathering in crops.", example: "The automated system helps predict the optimal harvest time." },
        { item: "food chain", explanation: "The series of processes by which food is grown or produced, sold, and eventually consumed.", example: "Our goal is to create a more transparent food chain." },
        { item: "Could you repeat the data?", explanation: "Pide que repitan una métrica o resultado clave.", example: "That's an impressive result. Could you repeat the data on the yield increase?" },
        { item: "Could you spell 'traceability'?", explanation: "Pide que deletreen un término técnico del sector.", example: "Could you spell 'traceability'?" },
        { item: "What is the benefit of blockchain here?", explanation: "Pide una aclaración del propósito de una tecnología en este contexto.", example: "I understand what blockchain is, but what is the specific benefit of blockchain here?" }
    ],
    scenario: "You are presenting the results of a pilot program for an AgroTech IoT solution to a panel on sustainable food production. Explain how your technology works and report on its success.",
    speaking: "Our IoT soil sensors resulted in a 15% increase in crop yield while using 30% less water. Furthermore, the entire food chain is tracked on the blockchain, ensuring complete traceability from harvest to consumer.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "drill down into", explanation: "To examine something in further detail.", example: "Let's drill down into the data from the soil sensors." },
        { item: "roll out", explanation: "(Recycled) To introduce a new product or system gradually.", example: "We plan to roll out this technology to all our farms next year." }
    ],
    compoundWords: [
        { item: "carbon footprint", explanation: "The amount of carbon dioxide released into the atmosphere as a result of the activities of a particular individual, organization, or community.", example: "Our solution helps farms reduce their carbon footprint." },
        { item: "supply chain", explanation: "The sequence of processes involved in the production and distribution of a commodity.", example: "Blockchain brings transparency to the entire supply chain." }
    ],
    didYouKnow: "Blockchain's immutability is key for traceability. Once a 'block' of data (like a harvest record) is added to the 'chain', it cannot be changed. This creates a tamper-proof audit trail that is visible to everyone in the supply chain, building trust between producers and consumers.",
    functionalChunks: {
        title: "Functional Chunks: Presenting Data-Driven Results",
        chunks: [
            { chunk: "The data indicates a X% increase/decrease in...", usage: "To report a key metric." },
            { chunk: "This resulted in a significant improvement in...", usage: "To state the positive outcome of your findings." },
            { chunk: "As you can see from this case study...", usage: "To introduce a specific example to support your point." },
            { chunk: "The key takeaway is that our technology enables...", usage: "To summarize the main benefit and conclusion." }
        ]
    },
    readingActivity: {
        title: "Reading: Food Traceability System",
        text: "Our new FoodTech platform provides complete traceability for the coffee supply chain.\n\nWhen a crop **is harvested**, the date and location **are recorded** on the blockchain. At each step of the food chain—from the farm, to the roaster, to the cafe—a new transaction **is added** to the digital ledger. This process **is immutable**.\n\nThe final consumer can scan a QR code on the coffee bag. This **shows** them the entire journey of their coffee. The data **indicates** that consumers are willing to pay more for this transparency. Our pilot program **resulted in** a 10% price premium for our partner farms.",
        comprehensionQuestions: [
            { question: "What is recorded on the blockchain when a crop is harvested?", answer: "The date and location." },
            { question: "What was the result of the pilot program for the partner farms?", answer: "It resulted in a 10% price premium for their coffee." }
        ]
    }
};