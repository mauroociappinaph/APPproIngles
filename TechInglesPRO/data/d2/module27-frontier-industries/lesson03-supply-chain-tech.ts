import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Advanced Logistics & Supply Chain Tech",
    grammar: {
        title: "Reporting Logistics & Process Description",
        explanation: "Use the passive voice to describe automated processes ('The shipment is tracked...'). Use the present simple and present continuous for reporting status.",
        examples: [
            "The location of every container **is tracked** in real-time using RFID.",
            "We **are currently experiencing** a delay in the shipping process.",
            "The blockchain **provides** an immutable record of the entire distribution process."
        ],
        commonMistakes: [
            {
                incorrect: "The location of every container are tracked.",
                correct: "The location of every container is tracked.",
                explanation: "The subject of the sentence is the singular noun 'location', not the plural 'container'. Therefore, it requires the singular verb 'is'."
            },
            {
                incorrect: "We currently experience a delay.",
                correct: "We are currently experiencing a delay.",
                explanation: "To describe a situation that is in progress at the present moment (indicated by 'currently'), the Present Continuous is the correct tense."
            }
        ]
    },
    vocabulary: [
        { item: "IoT supply chain", explanation: "The use of Internet of Things devices to gain real-time visibility into a supply chain.", example: "Our IoT supply chain solution helps prevent delays." },
        { item: "blockchain transport", explanation: "The use of blockchain technology to create a secure and transparent record of transportation and logistics.", example: "Blockchain transport reduces fraud and improves traceability." },
        { item: "shipping", explanation: "The transport of goods by sea or some other means.", example: "The shipping status has been updated." },
        { item: "distribution", explanation: "The action of sharing something out among a number of recipients.", example: "We need to optimize our global distribution network." },
        { item: "RFID (Radio-Frequency Identification)", explanation: "A technology that uses electromagnetic fields to automatically identify and track tags attached to objects.", example: "Each package has an RFID tag for easy tracking." },
        { item: "tracking", explanation: "The process of monitoring the location and status of a shipment.", example: "Real-time tracking is essential for our customers." }
    ],
    scenario: "You are in an international logistics board meeting. Present a report on the traceability of a shipment, using a dashboard that visualizes data from an IoT and blockchain-based system.",
    speaking: "Simulate a call with a supply chain partner. 'I am checking the dashboard now. The RFID tracking shows the shipment is currently in the port of Singapore. The blockchain record confirms it passed customs this morning.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "supply chain", explanation: "The sequence of processes involved in the production and distribution of a commodity.", example: "Visibility is the biggest challenge in a global supply chain." },
        { item: "real-time", explanation: "The actual time during which a process or event occurs.", example: "We provide real-time tracking for all shipments." }
    ],
    didYouKnow: "Maersk, one of the world's largest shipping companies, co-developed a blockchain-based platform called TradeLens. It aims to create a single, shared view of transactions and shipments for all participants in the supply chain, from freight forwarders to customs authorities, reducing paperwork and improving efficiency.",
    readingActivity: {
        title: "Reading: Logistics Dashboard Update",
        text: "**Shipment ID**: GL-8871\n\n**Status**: In Transit (Delayed)\n\n**Latest Update**: The shipment **is currently experiencing** a delay at the port of Rotterdam due to customs inspections. The location of the container **is tracked** by RFID, and our dashboard shows it has not moved in 12 hours.\n\n**Blockchain Record**: The blockchain record **provides** a full history. It confirms the container **was loaded** in Shanghai on schedule. All previous steps are verified.\n\n**Next Action**: We are monitoring the situation. An automated alert **will be sent** as soon as the status changes.",
        comprehensionQuestions: [
            { question: "What is the current status of the shipment?", answer: "In Transit, but delayed." },
            { question: "What technology is used to track the location of the container?", answer: "RFID (Radio-Frequency Identification)." }
        ]
    }
};