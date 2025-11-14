import { Lesson } from '../../../../types';

export const lesson08: Lesson = {
    title: "Advanced LegalTech & Digital Justice",
    grammar: {
        title: "Reporting Legal Cases, Argumentation, & Compliance Terminology",
        explanation: "LegalTech requires highly formal and precise language. Use passive voice for objective case reporting, structured argumentation for defense, and specific terminology for compliance.",
        examples: [
            "The evidence **was deemed admissible** by the court.",
            "Our argument **is that** the AI's decision-making process **did not violate** existing regulations.",
            "During e-discovery, we **must produce** all relevant digital communications."
        ],
        commonMistakes: [
            {
                incorrect: "The court deemed the evidence as admissible.",
                correct: "The court deemed the evidence admissible.",
                explanation: "The verb 'to deem' is a formal verb meaning 'to consider'. It is followed by an object and a complement, without 'as' (e.g., 'deem it necessary', 'deem the evidence admissible')."
            },
            {
                incorrect: "We must to produce all relevant communications.",
                correct: "We must produce all relevant communications.",
                explanation: "After the modal verb 'must', use the base form of the verb ('produce') without 'to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The evidence ___ admissible by the court.",
            options: ["deemed", "was deemed", "has deemed"],
            answer: "was deemed"
        }
    },
    vocabulary: [
        { item: "regulation", explanation: "(Recycled) A rule or directive made and maintained by an authority.", example: "We must stay updated on the latest data privacy regulations." },
        { item: "litigation", explanation: "The process of taking legal action.", example: "The company is facing litigation over a patent dispute." },
        { item: "testify", explanation: "Give evidence as a witness in a law court.", example: "The expert witness will testify about the digital forensics." },
        { item: "admissible", explanation: "Acceptable or valid, especially as evidence in a court of law.", example: "Is this digital evidence admissible in court?" },
        { item: "evidence", explanation: "Information drawn from personal testimony, a document, or a material object, used to establish facts in a legal investigation.", example: "The logs provided crucial evidence for the prosecution." },
        { item: "e-discovery (electronic discovery)", explanation: "The process in which electronic data is sought, located, secured, and searched with the intent of using it as evidence in a civil or criminal legal case.", example: "The e-discovery process for this case will be massive." },
        { item: "prosecution", explanation: "The institution and conducting of legal proceedings against someone in respect of a criminal charge.", example: "The prosecution's case relies heavily on the digital evidence." }
    ],
    scenario: "You are a LegalTech consultant. Simulate a mock tech trial or write an amicus brief (a legal document filed by a non-party with a strong interest in the case). You must defend or analyze a case involving AI in the judicial system.",
    speaking: "Role-play: You are an expert witness testifying in an international tribunal about a case of digital intellectual property theft. 'Based on my analysis of the evidence, the code was copied verbatim. The prosecution can demonstrate a clear chain of custody for this evidence, making it admissible.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "amicus brief", explanation: "A legal document filed in appellate court cases by non-litigants with a strong interest in the subject matter.", example: "We are filing an amicus brief to provide our expert opinion on the AI's role." },
        { item: "expert witness", explanation: "A person who is permitted to testify at a trial because of special knowledge or proficiency in a particular field.", example: "She is serving as an expert witness on digital forensics." }
    ],
    didYouKnow: "'E-discovery' is a huge part of modern litigation. It can involve analyzing millions of emails, chat messages, and documents. AI is now frequently used in e-discovery to sort through this data and find relevant evidence, a process called 'Technology Assisted Review' (TAR).",
    readingActivity: {
        title: "Reading: An Expert Witness Statement",
        text: "**Expert Witness Statement: Dr. Anna Schmidt**\n\nI was retained by the prosecution to conduct a forensic analysis of the defendant's hard drive. The e-discovery process focused on recovering deleted files and analyzing network logs.\n\nMy analysis of the evidence shows that a file containing the stolen source code was copied to an external USB drive at 14:32 on the day of the incident. This evidence is admissible because a clear chain of custody was maintained.\n\nIt is my expert opinion that the digital evidence conclusively demonstrates that the defendant exfiltrated the intellectual property. I am prepared to testify to these findings in court.",
        comprehensionQuestions: [
            { question: "What did the expert witness's analysis show?", answer: "That a file with the stolen source code was copied to an external USB drive at a specific time." },
            { question: "Why is the evidence considered 'admissible'?", answer: "Because a clear chain of custody was maintained." }
        ]
    }
};