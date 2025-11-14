import { Lesson } from '../../../../types';

export const lesson02: Lesson = {
    title: "Advocacy & Digital Public Policy",
    grammar: {
        title: "Advocacy, Policy Debate, & Regulatory Formal",
        explanation: "Use formal language for policy debates, including modals of obligation ('must', 'should'), passive voice for objectivity, and specific legal terminology.",
        examples: [
            "We **advocate for** policies that protect digital rights for all citizens.",
            "This regulation **should be adopted** internationally to ensure a level playing field.",
            "The **sovereignty** of a nation's data must be respected."
        ],
        commonMistakes: [
            {
                incorrect: "We advocate to protect digital rights.",
                correct: "We advocate for policies that protect digital rights.",
                explanation: "The verb 'advocate' is typically followed by the preposition 'for' when specifying the cause or policy you support."
            },
            {
                incorrect: "This regulation should be adopt internationally.",
                correct: "This regulation should be adopted internationally.",
                explanation: "The passive voice structure with a modal verb is: modal + be + past participle ('adopted')."
            }
        ]
    },
    vocabulary: [
        { item: "policy paper", explanation: "A document that provides a comprehensive overview of an issue and recommends a course of action.", example: "Our NGO published a policy paper on AI ethics." },
        { item: "lobbying", explanation: "The act of seeking to influence a politician or public official on an issue.", example: "We are lobbying for stronger data protection laws." },
        { item: "public interest", explanation: "The welfare or well-being of the general public.", example: "This technology should be regulated in the public interest." },
        { item: "public hearings", explanation: "A formal meeting for receiving testimony from the public at large on a local issue or proposed government action.", example: "We will testify at the public hearings on the new surveillance bill." },
        { item: "digital rights", explanation: "Human rights that allow individuals to access, use, create, and publish digital media.", example: "Freedom of expression is a fundamental digital right." },
        { item: "public policy", explanation: "The principles on which social laws are based.", example: "We are developing a new public policy on AI ethics." },
    ],
    scenario: "You are participating in a simulated congressional debate or a global regulatory management session. You need to defend a position on a new tech policy and analyze its impact on public interest and digital rights.",
    speaking: "Prepare a one-minute opening statement for a public hearing on a new AI regulation. Argue that your policy paper's recommendations best serve the public interest.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "policy brief", explanation: "A concise summary of a particular issue and its policy recommendations.", example: "We submitted a policy brief to the legislative committee." },
        { item: "human rights", explanation: "The basic rights and freedoms that belong to every person in the world.", example: "Access to the internet is considered a human right by some." }
    ],
    didYouKnow: "Estonia is often considered one of the world's most advanced digital societies. It has a comprehensive digital identity system, and citizens can vote, pay taxes, and access health records online. This makes it a key case study in public policy debates about digital democracy and governance.",
    readingActivity: {
        title: "Reading: A Policy Brief",
        text: "**Policy Brief: Regulating Facial Recognition Technology**\n\n**Issue**: The unregulated use of facial recognition technology poses a significant threat to digital rights and the public interest.\n\n**Recommendation**: We advocate for a moratorium on the use of this technology by law enforcement until clear, human rights-based regulations are established. Any future regulation **must** include provisions for transparency and public accountability. This new public policy **should be adopted** at a national level to ensure consistent protection for all citizens.\n\n**Conclusion**: The potential for misuse is too great to allow this technology to be deployed without strong legal safeguards. It is imperative that we act now to protect our fundamental freedoms.",
        comprehensionQuestions: [
            { question: "What is the main recommendation of the policy brief?", answer: "A moratorium (a temporary prohibition) on the use of facial recognition by law enforcement until regulations are established." },
            { question: "What does the brief say 'must' be included in any future regulation?", answer: "Provisions for transparency and public accountability." }
        ]
    }
};