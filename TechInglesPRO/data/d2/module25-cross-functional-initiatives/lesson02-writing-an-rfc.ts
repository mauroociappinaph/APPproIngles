import { Lesson } from '../../../../types';

export const lesson02: Lesson = {
    title: "Writing a Request For Comments (RFC)",
    grammar: {
        title: "Formal Proposal Language",
        explanation: "An RFC is a formal document used to propose a technical change and solicit feedback. The language must be precise, objective, and well-structured.\n\n- **Use of Passive Voice**: To maintain an objective tone. 'It is proposed that...'\n- **Formal Modals**: Use 'shall' for requirements. 'The new service shall expose a gRPC endpoint.'\n- **Clear Sectioning**: Use formal headings like 'Abstract', 'Motivation', 'Technical Specification', 'Drawbacks', 'Alternatives Considered'.",
        examples: [
            "**It is proposed that** the authentication service be refactored into a separate microservice.",
            "The primary **motivation** for this change is to improve security and scalability.",
            "The proposed implementation **shall adhere to** the company's existing coding standards.",
            "One **alternative considered** was to use a third-party service, but it was rejected due to cost."
        ],
        commonMistakes: [
            {
                incorrect: "I propose that the service should be refactored.",
                correct: "It is proposed that the authentication service be refactored.",
                explanation: "Using the passive form 'It is proposed that...' is more formal and objective than using 'I propose...'. Additionally, the subjunctive 'be refactored' is standard in such formal proposals."
            },
            {
                incorrect: "The new service must adhere to the standards.",
                correct: "The proposed implementation shall adhere to the company's existing coding standards.",
                explanation: "In formal technical specification documents like RFCs, 'shall' is often used to indicate a strict requirement, which is even stronger and more formal than 'must'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The primary ___ for this change is to improve security and scalability.",
            options: ["motive", "motivation", "motivating"],
            answer: "motivation"
        }
    },
    vocabulary: [
        { item: "RFC (Request For Comments)", explanation: "A formal document that describes a proposed change to a system and invites discussion.", example: "I've published an RFC for the new logging strategy." },
        { item: "consensus", explanation: "(Recycled) General agreement.", example: "The goal of the RFC process is to build consensus before implementation begins." },
        { item: "rationale", explanation: "(Recycled) The set of reasons or logical basis for a course of action.", example: "The rationale for this decision is outlined in the motivation section." },
        { item: "drawback", explanation: "A disadvantage or problem.", example: "We need to be transparent about the potential drawbacks of this approach." },
        { item: "obsolete", explanation: "(Recycled) No longer produced or used; out of date.", example: "This RFC proposes a plan to deprecate the obsolete API endpoints." },
        { item: "Could you repeat the point from section 3.2?", explanation: "Pide que aclaren una parte específica de un documento formal.", example: "Could you repeat the point from section 3.2 of the RFC?" },
        { item: "Could you spell 'rationale'?", explanation: "Pide que deletreen un término formal.", example: "Could you spell 'rationale'?" },
        { item: "What does 'RFC' stand for?", explanation: "Pide el significado de un acrónimo de proceso técnico.", example: "I'm not familiar with this process. What does 'RFC' stand for?" }
    ],
    scenario: "Write the 'Motivation' section of an RFC to propose a switch from REST APIs to gRPC for internal service communication. Focus on the current problems and the expected benefits.",
    speaking: "In this RFC, I propose a new architecture. The motivation is to reduce latency. The technical specification is detailed in section 3. A potential drawback is the learning curve, but the long-term benefits are significant.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "put forward", explanation: "To propose an idea for consideration.", example: "I'm putting forward a new proposal in my RFC." },
        { item: "shoot down", explanation: "(Informal) To reject an idea or proposal.", example: "My last RFC was shot down because it was too expensive." }
    ],
    compoundWords: [
        { item: "design document", explanation: "A document that outlines the design of a system or feature. An RFC is a type of design document.", example: "Please write a design document before you start coding." },
        { item: "stakeholder feedback", explanation: "Input and opinions from people who have an interest in the project.", example: "The RFC process is a great way to gather stakeholder feedback early." }
    ],
    didYouKnow: "The very first RFC was published in 1969 by Steve Crocker. It was titled 'Host Software' and outlined the basic communication protocols for the ARPANET, the precursor to the modern internet. The informal, collaborative spirit of that first document set the tone for decades of open internet development.",
    readingActivity: {
        title: "Reading: An RFC Excerpt",
        text: "**RFC 075: Standardized Logging Format**\n\n**1. Abstract**\nThis document proposes a new, standardized JSON format for all service logs.\n\n**2. Motivation**\nThe primary motivation for this change is the current inconsistency in our logging, which makes debugging cross-service issues difficult and time-consuming. A standardized format will enable automated parsing and analysis, significantly improving our incident response capabilities.\n\n**3. Technical Specification**\nAll log entries **shall** be a single-line JSON object. The new format **shall** include a timestamp, a service name, and a severity level. **It is proposed that** we adopt this standard for all new services immediately.",
        comprehensionQuestions: [
            { question: "What is the main motivation for this proposed change?", answer: "The current logging inconsistency makes debugging difficult, and a standard format will improve incident response." },
            { question: "What is one strict requirement ('shall') of the new technical specification?", answer: "All log entries shall be a single-line JSON object, OR the format shall include a timestamp, service name, and severity level." }
        ]
    }
};