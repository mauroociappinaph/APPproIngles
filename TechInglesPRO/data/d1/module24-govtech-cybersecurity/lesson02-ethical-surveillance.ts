import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Ethical Surveillance & Automated Justice",
    grammar: {
        title: "Ethical Debate & Persuasive Reporting",
        explanation: "Debating ethics requires language that can weigh pros and cons, express moral obligation, and present persuasive arguments. Use balanced structures and modals of obligation.\n\n- **Balanced Arguments**: 'While [benefit] is a valid point, we must consider [drawback].'\n- **Expressing Obligation**: 'We **have a responsibility to** protect citizen privacy.' / 'The system **should be** transparent.'\n- **Persuasive Reporting**: 'The evidence **strongly suggests that** this technology could lead to...', 'Therefore, it is **imperative that** we establish clear regulations.'",
        examples: [
            "**While** facial recognition can improve security, its potential for misuse **is a significant concern**.",
            "We **must ensure** that automated justice systems do not perpetuate existing biases.",
            "The **legal implications** of a widespread privacy breach **cannot be overstated**."
        ],
        commonMistakes: [
            {
                incorrect: "While facial recognition can improve security, but its potential for misuse is a concern.",
                correct: "While facial recognition can improve security, its potential for misuse is a significant concern.",
                explanation: "'While' is a subordinating conjunction that already introduces a contrast. You do not need to add another conjunction like 'but'."
            },
            {
                incorrect: "We must to ensure that automated systems do not perpetuate bias.",
                correct: "We must ensure that automated justice systems do not perpetuate existing biases.",
                explanation: "After the modal verb 'must', use the base form of the verb ('ensure') without 'to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ facial recognition can improve security, its potential for misuse is a significant concern.",
            options: ["Because", "Therefore", "While"],
            answer: "While"
        }
    },
    vocabulary: [
        { item: "vigilante justice", explanation: "Taking the law into one's own hands.", example: "Unregulated surveillance can lead to a form of digital vigilante justice." },
        { item: "surveillance tech", explanation: "Technology used to monitor people's activities or information.", example: "The city is deploying new surveillance tech in public spaces." },
        { item: "privacy breach", explanation: "An incident where sensitive or private information is accessed without permission.", example: "A privacy breach could expose the data of millions." },
        { item: "accountability", explanation: "The state of being responsible for something.", example: "There needs to be clear accountability for the decisions made by the AI." },
        { item: "legal implications", explanation: "The legal consequences of an action.", example: "We need to consult with lawyers about the legal implications." },
        { item: "facial recognition", explanation: "Technology that identifies a person from a digital image or video.", example: "The use of facial recognition by law enforcement is controversial." },
        { item: "automated justice", explanation: "The use of algorithms to assist or even make judicial decisions.", example: "Automated justice systems must be audited for bias." },
        { item: "algorithmic bias", explanation: "Systematic and repeatable errors in a computer system that create unfair outcomes.", example: "Training data can introduce algorithmic bias into the system." },
        { item: "Could you repeat the point about accountability?", explanation: "Pide que aclaren un punto en un debate ético.", example: "Could you repeat the point about accountability for black-box algorithms?" },
        { item: "Could you spell 'vigilante'?", explanation: "Pide que deletreen un término sociopolítico.", example: "Could you spell 'vigilante'?" },
        { item: "What is a 'black-box algorithm'?", explanation: "Pide la definición de un concepto técnico clave en los debates sobre ética de la IA.", example: "You mentioned accountability is difficult. What is a 'black-box algorithm'?" }
    ],
    scenario: "You are a policy advisor preparing a report for a government committee on the ethical implications of implementing a city-wide AI-powered surveillance system using facial recognition.",
    speaking: "Present a brief argument for or against the use of 'automated justice' systems for minor legal infractions, considering both efficiency and the risk of algorithmic bias.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "weigh in on", explanation: "To give an opinion or enter a discussion.", example: "Several civil rights groups have weighed in on the issue." },
        { item: "fall through the cracks", explanation: "To be missed or overlooked by a system.", example: "We must ensure that marginalized groups don't fall through the cracks of an automated justice system." }
    ],
    compoundWords: [
        { item: "mission creep", explanation: "The gradual broadening of the original objectives of a mission or project.", example: "We must guard against mission creep, where surveillance tech is used for purposes it wasn't intended for." },
        { item: "black-box algorithm", explanation: "An AI system whose inner workings are not understood by its creators or users.", example: "The lack of transparency in black-box algorithms is a major concern for accountability." }
    ],
    didYouKnow: "The debate over surveillance often references the 'Panopticon', a concept by philosopher Jeremy Bentham. It's a prison design where a single guard can observe all inmates without them knowing if they are being watched. This forces the inmates to regulate their own behavior, which is a powerful metaphor for the effect of modern digital surveillance.",
    functionalChunks: {
        title: "Functional Chunks: Debating Ethical Dilemmas",
        chunks: [
            { chunk: "The fundamental trade-off is between [security] and [privacy].", usage: "To frame the central conflict of the debate." },
            { chunk: "On one hand, [X] offers significant benefits. On the other hand...", usage: "To present a balanced, two-sided argument." },
            { chunk: "My primary concern revolves around the potential for...", usage: "To state your main reservation or worry." },
            { chunk: "Where do we draw the line?", usage: "A rhetorical question to highlight the difficulty of setting ethical boundaries." },
            { chunk: "We have a moral obligation to...", usage: "To assert a strong ethical or moral duty." }
        ]
    },
    readingActivity: {
        title: "Reading: A Policy Debate",
        text: "Senator A: 'This city-wide facial recognition system will significantly improve public safety. It is a necessary tool for modern law enforcement.'\n\nSenator B: 'I disagree. **While** I understand the goal of improving safety, we **must consider** the profound legal implications for citizen privacy. This technology creates a permanent record of people's movements. We **have a responsibility to** protect our citizens from mass surveillance.'\n\nSenator A: 'The system will have strict oversight.'\n\nSenator B: 'But the potential for misuse and algorithmic bias is too great. The evidence **strongly suggests that** these systems are less accurate for minority groups. It is **imperative that** we prioritize civil liberties.'",
        comprehensionQuestions: [
            { question: "What is Senator A's main argument for the system?", answer: "That it will significantly improve public safety." },
            { question: "What are two of Senator B's main arguments against the system?", answer: "The implications for citizen privacy, the risk of mass surveillance, the potential for misuse, and the problem of algorithmic bias against minority groups." }
        ]
    }
};