import { Lesson } from '@/types';

export const lesson03: Lesson = {
    title: "Legal Compliance & Ethical Defense",
    grammar: {
        title: "Reporting, Defending Positions & Modals of Obligation",
        explanation: "Legal and ethical discussions require formal language. Use the passive voice for objective reporting ('The data was breached'), modals of obligation ('must', 'shall') to state requirements, and structured phrases to defend a position.\n\n- **Reporting**: 'It was discovered that...'\n- **Obligation**: 'We **must** comply with GDPR.' / 'The data **shall not** be stored longer than necessary.'\n- **Defending**: 'Our position is that we acted in accordance with...'",
        examples: [
            "The incident **was reported** to the authorities within the required timeframe.",
            "Under the GDPR, we **must** have a legal basis for processing personal data.",
            "Our defense **is predicated on the fact that** we took all reasonable steps to protect the data."
        ],
        commonMistakes: [
            {
                incorrect: "We must to have a legal basis for processing data.",
                correct: "We must have a legal basis for processing personal data.",
                explanation: "After modal verbs of obligation like 'must' or 'shall', use the base form of the verb without 'to'."
            },
            {
                incorrect: "Our defense is predicated that we took all reasonable steps.",
                correct: "Our defense is predicated on the fact that we took all reasonable steps.",
                explanation: "The formal expression is 'predicated on' or 'predicated on the fact that'. It requires the preposition 'on'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Under the GDPR, we ___ have a legal basis for processing personal data.",
            options: ["should", "can", "must"],
            answer: "must"
        }
    },
    vocabulary: [
        { item: "privacy", explanation: "(Recycled) The right of people not to reveal information about themselves.", example: "Data privacy is a legal and ethical obligation." },
        { item: "law", explanation: "The system of rules which a particular country or community recognizes as regulating the actions of its members.", example: "We must operate within the boundaries of international law." },
        { item: "compliance", explanation: "(Recycled) The action or fact of complying with a wish or command.", example: "The company has a dedicated compliance department." },
        { item: "copyright", explanation: "The exclusive legal right to print, publish, perform, film, or record literary, artistic, or musical material.", example: "Using that open-source library without checking the license could be a copyright violation." },
        { item: "GDPR (General Data Protection Regulation)", explanation: "A regulation in EU law on data protection and privacy.", example: "Our data handling policies must be GDPR-compliant." },
        { item: "liability", explanation: "The state of being legally responsible for something.", example: "A data breach could result in significant legal liability." },
        { item: "jurisdiction", explanation: "The official power to make legal decisions and judgments.", example: "This case falls under European jurisdiction." },
    ],
    scenario: "Your company is facing a potential GDPR violation after a data breach. You are on a legal panel to analyze the situation, assess liability, and formulate a public policy statement.",
    speaking: "Role-play: You are the company's Data Protection Officer. In a legal panel debate, defend your company's actions. 'Our position is that we have always been fully compliant with GDPR. The breach was the result of a sophisticated, state-sponsored attack, and we reported it to the relevant authorities as soon as it was discovered. We took every reasonable measure.'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "abide by", explanation: "To accept or act in accordance with a rule or decision.", example: "We must abide by the terms of the data processing agreement." },
        { item: "draw up", explanation: "(Recycled) To prepare something in writing, especially a formal document.", example: "Our legal team will draw up a new privacy policy." }
    ],
    didYouKnow: "Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies. Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies. Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies. risk analysis",
        { item: "policy statement", explanation: "A formal document outlining a company's stance or plan on a particular issue.", example: "We are preparing a policy statement regarding the use of AI." }
    ],
    functionalChunks: {
    title: ${chunksMatch[0].match(/title:s*"([^"]*)"/)[1] ? JSON.stringify(chunksMatch[0].match(/title:s*"([^"]*)"/)[1]) : '"Functional Chunks"'},
    chunks: [
                    {
          chunk: "Our position is that...",
          usage: "To formally state your argument or defense."
        },        {
          chunk: "We acted in full compliance with...",
          usage: "To assert that you followed the rules or laws."
        },        {
          chunk: "The evidence shows that we took all reasonable precautions.",
          usage: "To argue that you were not negligent."
        },        {
          chunk: "This falls under the jurisdiction of...",
          usage: "To specify which legal system applies."
        },        {
          chunk: "It is imperative that we...",
          usage: "To state a necessary action with a high degree of formality and urgency."
        },]
  },
    readingActivity: {
        title: "Reading: A Draft Policy Statement",
        text: "In light of the recent security incident, our organization is issuing this statement. An unauthorized third party gained access to a subset of our user data. The incident was reported to the relevant data protection authorities in accordance with GDPR requirements. We must emphasize that we have always prioritized data privacy, and all sensitive data is encrypted. We are conducting a full risk analysis to prevent future occurrences. Our legal team is drawing up a more detailed report for all stakeholders.",
        comprehensionQuestions: [
            { question: "What action was taken in accordance with GDPR?", answer: "The incident was reported to the relevant data protection authorities." },
            { question: "What is the legal team currently doing?", answer: "They are drawing up a more detailed report." }
        ]
    }
};