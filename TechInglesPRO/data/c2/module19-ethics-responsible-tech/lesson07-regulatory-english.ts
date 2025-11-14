import { Lesson } from '../../../../types';

export const lesson07: Lesson = {
    title: "Regulatory English for International Standards",
    grammar: {
        title: "Technical Regulatory Language & Formal Compliance",
        explanation: "Regulatory language is formal, precise, and objective. It uses the passive voice to describe requirements and modals of obligation ('must', 'shall') to define non-negotiable rules as seen in standards documents.",
        examples: [
            "The device **must undergo** a thorough conformity assessment.",
            "All documentation **shall be provided** to the auditor upon request.",
            "This quality management system **is in compliance with** ISO 13485."
        ],
        commonMistakes: [
            {
                incorrect: "All documentation shall provided to the auditor.",
                correct: "All documentation shall be provided to the auditor.",
                explanation: "'Shall' is a modal verb. The passive voice with a modal is formed: modal + be + past participle."
            },
            {
                incorrect: "The device must to undergo a thorough assessment.",
                correct: "The device must undergo a thorough assessment.",
                explanation: "After the modal verb 'must', use the base form of the verb ('undergo') without 'to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "This quality management system is in ___ with ISO 13485.",
            options: ["compliant", "compliance", "comply"],
            answer: "compliance"
        }
    },
    vocabulary: [
        { item: "FDA (Food and Drug Administration)", explanation: "The regulatory body in the United States responsible for protecting public health.", example: "We need to get FDA approval before marketing our medical device in the US." },
        { item: "CE mark (Conformité Européenne)", explanation: "A certification mark that indicates conformity with health, safety, and environmental protection standards for products sold within the European Economic Area (EEA).", example: "The product cannot be sold in Europe without a CE mark." },
        { item: "ISO (International Organization for Standardization)", explanation: "An international standard-setting body composed of representatives from various national standards organizations.", example: "Our company is certified under ISO 9001 for quality management." },
        { item: "conformity", explanation: "Compliance with standards, rules, or laws.", example: "The audit will verify the conformity of our processes." },
        { item: "audit", explanation: "An official inspection of an organization's accounts, quality systems, or procedures.", example: "We are preparing for the annual regulatory audit." },
        { item: "certification", explanation: "The action of providing someone or something with an official document attesting to a status or level of achievement.", example: "We need to obtain certification before we can launch the product." },
        { item: "dossier", explanation: "A collection of documents about a particular person, event, or subject.", example: "The regulatory dossier must be submitted by the end of the month." },
    ],
    scenario: "You are the head of compliance for a HealthTech startup. Prepare a dossier for a CE mark audit and simulate the presentation of your quality management system to the regulatory body.",
    speaking: "Role-play a regulatory audit. An auditor asks: 'Please demonstrate how your quality management system is in conformity with ISO 13485.' Formulate your response, highlighting key processes and documentation.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "abide by", explanation: "(Recycled) To accept and act in accordance with a rule or law.", example: "We are legally required to abide by these regulations." },
        { item: "draw up", explanation: "(Recycled) To prepare a formal document.", example: "We need to draw up the conformity declaration." }
    ],
    compoundWords: [
        { item: "quality management system (QMS)", explanation: "A formalized system that documents processes, procedures, and responsibilities for achieving quality policies and objectives.", example: "Our QMS is certified under ISO 9001." },
        { item: "regulatory body", explanation: "A public authority or government agency responsible for exercising autonomous authority over some area of human activity in a regulatory or supervisory capacity.", example: "The FDA is a powerful regulatory body." }
    ],
    didYouKnow: "The FDA approval process in the U.S. and the CE marking process in Europe are fundamentally different. The FDA directly reviews and approves products (a 'pre-market approval' system). For many products, the CE mark is a self-certification where the manufacturer declares conformity, though for higher-risk products, a 'Notified Body' (a third-party organization) must be involved.",
    functionalChunks: {
        title: "Functional Chunks: Handling a Regulatory Audit",
        chunks: [
            { chunk: "As you can see in section [X] of our dossier...", usage: "To direct an auditor to specific evidence in your documentation." },
            { chunk: "This process ensures our conformity with the [ISO/FDA] standard.", usage: "To explicitly state compliance with a specific regulation." },
            { chunk: "We maintain a complete audit trail for all changes.", usage: "To demonstrate traceability and accountability." },
            { chunk: "Our quality management system is designed to...", usage: "To explain the purpose and function of your QMS." },
            { chunk: "We are prepared to provide any further documentation required.", usage: "A formal and cooperative closing statement." }
        ]
    },
    readingActivity: {
        title: "Reading: A Declaration of Conformity",
        text: "**Declaration of Conformity**\n\nWe, the manufacturer, declare that the medical device 'Cardio-Monitor X2' **is in conformity with** the essential requirements of the EU Medical Device Regulation.\n\nThe device **must be** used in accordance with the provided instructions. The technical dossier, which demonstrates conformity, **has been drawn up** and **shall be made available** to the regulatory body upon request. All manufacturing processes **are certified** under ISO 13485.",
        comprehensionQuestions: [
            { question: "What does the manufacturer declare about the 'Cardio-Monitor X2' device?", answer: "That it is in conformity with the essential requirements of the EU Medical Device Regulation." },
            { question: "What does the document say 'shall be made available' upon request?", answer: "The technical dossier." }
        ]
    }
};