import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "NGOs & Sustainable Development",
    grammar: {
        title: "Advocacy, Grant Writing & Accountability Reporting",
        explanation: "Language for social impact focuses on persuasion (advocacy), formal proposals (grant writing), and transparent, data-driven results (accountability reporting).",
        examples: [
            "We **advocate for** digital literacy in underserved communities.",
            "This grant proposal **outlines a project to provide** solar-powered internet access to 10 remote villages.",
            "Our impact assessment **demonstrates a 40% improvement** in educational outcomes."
        ],
        commonMistakes: [
            {
                incorrect: "This grant proposes to providing internet access...",
                correct: "This grant proposal outlines a project to provide internet access.",
                explanation: "The verb 'propose' is typically followed by a noun phrase ('a project') or a gerund ('proposes providing...'). For clarity in a formal proposal, stating 'outlines a project to provide...' is a strong and clear structure."
            },
            {
                incorrect: "Our assessment demonstrates a 40% of improvement...",
                correct: "Our impact assessment demonstrates a 40% improvement...",
                explanation: "When using a percentage as an adjective before a noun, omit the preposition 'of'."
            }
        ]
    },
    vocabulary: [
        { item: "NGO (Non-Governmental Organization)", explanation: "An organization that operates independently of any government, typically one whose purpose is to address a social or political issue.", example: "We are an international NGO focused on tech for good." },
        { item: "nonprofit", explanation: "An organization that does not earn profits for its owners. All of the money earned is used in pursuing the organization's objectives.", example: "Our foundation is registered as a nonprofit." },
        { item: "impact assessment", explanation: "The process of identifying the future consequences of a current or proposed action.", example: "We are conducting an impact assessment for the project." },
        { item: "digital divide", explanation: "The gap between those who have access to modern technology and those who do not.", example: "Our mission is to bridge the digital divide." },
        { item: "capacity building", explanation: "The process by which individuals and organizations obtain, improve, and retain the skills and knowledge needed to do their jobs competently.", example: "The project includes a capacity building component for local teachers." },
        { item: "sustainable development goals (SDGs)", explanation: "A collection of 17 interlinked global goals designed to be a 'blueprint to achieve a better and more sustainable future for all'.", example: "Our work directly contributes to SDG 4: Quality Education." },
        { item: "charter", explanation: "A formal document describing the rights, aims, and principles of an organization.", example: "The NGO's charter was written in 1995." },
    ],
    scenario: "You are the leader of a 'Tech for Good' initiative. Write a grant proposal for a new project that aims to bridge the digital divide, and explain how it aligns with the UN's Sustainable Development Goals (SDGs).",
    speaking: "Role-play a presentation to potential international volunteers for a social tech project. Explain the project's mission, its social impact goals, and how it will contribute to capacity building in the community.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [
        { item: "grant writing", explanation: "The practice of writing a proposal to request funding.", example: "Grant writing is a very competitive and specialized skill." },
        { item: "tech for good", explanation: "A movement and community that uses technology to create solutions for social and environmental problems.", example: "The 'Tech for Good' sector is growing rapidly." }
    ],
    didYouKnow: "Many tech companies offer grants and volunteer programs to support 'Tech for Good' initiatives. For example, Google.org provides funding and employee expertise to non-profits using technology to tackle global challenges.",
    readingActivity: {
        title: "Reading: A Grant Proposal Summary",
        text: "**Project Title**: Connect & Learn: Bridging the Digital Divide in Rural Communities.\n\n**Abstract**: This grant proposal outlines a project to provide internet access and digital literacy training to 5,000 students in underserved rural areas. By installing solar-powered community internet hubs, we aim to address the digital divide.\n\n**Alignment with SDGs**: This initiative directly contributes to Sustainable Development Goal 4 (Quality Education) and SDG 10 (Reduced Inequalities).\n\n**Impact Assessment**: Our pilot program in a similar region demonstrates a 40% improvement in educational outcomes and a 25% increase in access to online resources. We advocate for the expansion of this successful model.",
        comprehensionQuestions: [
            { question: "What is the main goal of the proposed project?", answer: "To provide internet access and digital literacy training to 5,000 students in rural areas." },
            { question: "Which two Sustainable Development Goals (SDGs) does the project align with?", answer: "SDG 4 (Quality Education) and SDG 10 (Reduced Inequalities)." }
        ]
    }
};