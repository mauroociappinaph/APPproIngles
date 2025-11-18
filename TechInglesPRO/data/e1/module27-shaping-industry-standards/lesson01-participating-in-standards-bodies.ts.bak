import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Standards Bodies & Interoperability",
    grammar: {
        title: "Formal Procedural & Diplomatic Language",
        explanation: "Communication in standards bodies (like the IETF or W3C) is formal and procedural. Use passive constructions for objectivity and hedging for diplomacy.\n\n- **Passive/Nominalization**: 'Standardization of protocols has facilitated interoperability.'\n- **Hedging/Softening**: 'There appears to be a growing consensus...'; 'A number of experts have raised concerns...'\n- **Formal Requirements (RFC 2119)**: Use of MUST, SHOULD, MAY.",
        examples: [
            "As per the **specification**, the client **MUST** handle this error code.",
            "I'd like to **propose an amendment** to the current draft.",
            "**There appears to be growing consensus** on this issue, but some concerns remain.",
            "The **standardization** of this protocol **is considered** a crucial step."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "In a formal specification, which word indicates a strict, non-negotiable requirement?",
            options: ["SHOULD", "MAY", "MUST"],
            answer: "MUST"
        }
    },
    vocabulary: [
        { item: "standards committee/body", explanation: "An organization responsible for developing and maintaining standards.", example: "He is a representative on the W3C standards committee." },
        { item: "working group", explanation: "A committee that meets to work on a specific topic or standard.", example: "I'm a member of the CSS Working Group." },
        { item: "interoperability", explanation: "The ability of different systems or components to exchange and make use of information.", example: "Open standards are essential for interoperability." },
        { item: "protocol", explanation: "A set of rules governing the exchange or transmission of data between devices.", example: "HTTP is a protocol for the web." },
        { item: "draft proposal", explanation: "A preliminary version of a proposed standard.", example: "The working group has published a new draft proposal for review." },
        { item: "ratification", explanation: "The action of giving formal consent to a standard, making it officially valid.", example: "The new standard is awaiting ratification by the members." },
        { item: "consensus", explanation: "(Recycled) General agreement, a key principle for making decisions in standards bodies.", example: "The working group reached consensus on the new HTML tag." }
    ],
    scenario: "You are part of a working group debating a new web standard. Another member has proposed something you disagree with. Write a formal response for the public mailing list, using diplomatic language and hedging to voice your concerns and propose an alternative.",
    speaking: "I would like to voice my support for this proposal. It addresses a critical interoperability issue that the current specification does not cover. I move that we proceed to a formal vote.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "draw up", explanation: "To prepare something in writing, especially a formal document.", example: "We need to draw up a new draft of the proposal." },
        { item: "hammer out", explanation: "To reach an agreement or solution after a long or difficult discussion.", example: "We finally hammered out the details of the protocol." }
    ],
    compoundWords: [
        { item: "request for comments (RFC)", explanation: "A formal document used by the IETF to describe new standards and protocols.", example: "HTTP/3 is defined in a series of RFCs." },
    ],
    didYouKnow: "In technical specifications, the words MUST, SHOULD, and MAY have very precise meanings defined by a document called RFC 2119. MUST means an absolute requirement. SHOULD means a strong recommendation that can be ignored with a good reason. MAY means a truly optional feature. This precision avoids ambiguity.",
    readingActivity: {
        title: "Reading: A Working Group Email",
        text: "Subject: Re: Draft Proposal for new <widget> element\n\nTo the working group,\n\nThank you for the latest draft proposal. I'd like to propose an amendment. While I agree that a new element is needed, there appears to be some ambiguity in the current specification.\n\nAs per section 3.2, the element **SHOULD** support attribute 'X'. However, for true interoperability, I believe it **MUST** be a requirement. If it is optional, we risk inconsistent implementations.\n\nI recommend that this point **be clarified** before the draft moves forward to ratification.",
        comprehensionQuestions: [
            { question: "What is the main concern raised in the email?", answer: "There is ambiguity in the specification regarding whether attribute 'X' is required or just recommended." },
            { question: "What is the formal recommendation made at the end?", answer: "That the point about attribute 'X' be clarified before the draft moves to ratification." }
        ]
    }
};