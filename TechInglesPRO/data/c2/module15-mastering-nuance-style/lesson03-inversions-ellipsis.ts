import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "Advanced Syntax: Inversions & Ellipsis",
    grammar: {
        title: "Inversions & Ellipsis for Emphasis and Fluency",
        explanation: "Mastering inversions and ellipsis separates advanced speakers. Inversions (changing the standard word order) add strong emphasis or formality. Ellipsis (omitting words) and substitution (using auxiliary verbs to avoid repetition) create concise, natural-sounding speech.\n\n- **Inversions with negative adverbs**: `Never`, `Not only`, `No sooner`. The auxiliary verb comes before the subject. 'We had never seen...' -> '**Never had we seen...**'\n\n- **Ellipsis & Substitution**: Omitting repeated words and using auxiliaries. 'She deployed early, and I also deployed early.' -> 'She deployed early, and **so did I**.' / 'I can review the code, and **Juan can, too**.'",
        examples: [
            "**Not only did we** fix the bug, **but we also** improved performance by 20%. (Inversion for emphasis)",
            "**No sooner had we** deployed the fix **than** another critical issue appeared. (Inversion for dramatic sequence)",
            "**Rarely have I seen** such elegant code. (Inversion)",
            "A: 'Is the new feature ready?' B: 'Not yet, but **it will be** soon.' (Ellipsis)",
            "Some engineers prefer TypeScript; **others, pure JavaScript**. (Ellipsis)",
            "The legacy system is inefficient, and **so is** the database. (Substitution)"
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Complete the sentence with the correct inversion: ___ seen such elegant code.",
            options: ["Rarely have I", "I have rarely", "Rarely I have"],
            answer: "Rarely have I"
        }
    },
    vocabulary: [
        { item: "the bottom line", explanation: "(Idiom) The most important fact in a situation.", example: "The bottom line is that we must ship this week, whatever it takes." },
        { item: "to play devil's advocate", explanation: "(Idiom) To argue against an idea for the sake of debate to test its strength.", example: "If I may play devil's advocate, what are the security implications of this approach?" },
        { item: "out of the box", explanation: "(Idiom) Thinking in a new, creative way.", example: "We need some out-of-the-box ideas to solve this problem." },
        { item: "case in point", explanation: "A clear example of a situation or problem.", example: "This memory leak is a case in point. We need better testing." },
    ],
    scenario: "You are in a high-level architectural review. Use an inversion to add emphasis to a critical point about a security flaw you've discovered. Then, use ellipsis or substitution to agree concisely with a colleague's point.",
    speaking: "Rephrase this sentence for greater impact using an inversion: 'We have never before faced a challenge of this magnitude.' Now, respond to this statement using ellipsis and substitution: 'The legacy system is inefficient.'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "boil down to", explanation: "(Recycled) To be summarized as; to have something as a main part.", example: "The entire debate boils down to one question: speed or stability?" },
    ],
    compoundWords: [],
    didYouKnow: "Inversions with 'No sooner...than...' and 'Hardly...when...' are used to describe two things that happen in immediate succession. They are quite formal and are a hallmark of a C2-level speaker.",
    readingActivity: {
        title: "Reading: Formal Incident Report",
        text: "The system outage on May 15th was a critical failure. **Never before have we** experienced a downtime of this length. The primary cause was a memory leak in the authentication service.\n\nThe service was consuming memory, and the monitoring system was, **too**. This prevented any alerts from being sent. **Not only did the service fail**, but the monitoring system also failed silently alongside it.\n\nThe engineering team responded quickly, but the operations team **did not**. **It was only after two hours that** the incident was escalated correctly. **Rarely have we seen** such a breakdown in communication.",
        comprehensionQuestions: [
            { question: "What inversion is used to emphasize the unprecedented nature of the downtime?", answer: "'Never before have we experienced...'" },
            { question: "What substitution is used to say 'the monitoring system was also consuming memory' more concisely?", answer: "...and the monitoring system was, too." }
        ]
    }
};