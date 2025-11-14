import { Lesson } from '../../../../types';

export const lesson02: Lesson = {
    title: "Formulating a 'Tech Thesis'",
    grammar: {
        title: "Language of Conviction & Abstraction",
        explanation: "A 'tech thesis' is a strong, arguable claim about the future of technology. It requires a language of conviction, supported by logical reasoning from first principles. It's about making a bold, defensible prediction.\n\n- **Declarative Statements**: Use strong, declarative sentences. 'The future of software is [X].'\n- **Reasoning from First Principles**: 'If we accept that [fundamental truth], then it logically follows that [conclusion].'\n- **Use of Analogy**: Use historical or scientific analogies to support your thesis.",
        examples: [
            "**My thesis is that** the next decade will be defined not by new programming languages, but by new ways of collaborating on code.",
            "**If we reason from first principles**, we know that humans seek efficiency. **Therefore**, any technology that eliminates tedious work will eventually be adopted.",
            "Just as the printing press democratized knowledge, open-source AI models **will democratize intelligence**."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "A bold, defensible prediction about the future of technology is called a ___.",
            options: ["question", "hypothesis", "thesis"],
            answer: "thesis"
        }
    },
    vocabulary: [
        { item: "thesis", explanation: "A statement or theory that is put forward as a premise to be maintained or proved.", example: "His thesis is that all software will eventually become a commodity." },
        { item: "first principles", explanation: "A basic proposition or assumption that cannot be deduced from any other proposition or assumption.", example: "To develop a strong thesis, you must reason from first principles." },
        { item: "inevitable", explanation: "Certain to happen; unavoidable.", example: "He argues that the shift to remote work was inevitable." },
        { item: "convergence", explanation: "The process of different things coming together and becoming similar.", example: "We are seeing a convergence of AI, biotech, and robotics." },
        { item: "theoretical framework", explanation: "A structure that can hold or support a theory of a research study.", example: "My thesis is built upon a theoretical framework that combines economic principles and technological trends." },
        { item: "Could you repeat your thesis statement?", explanation: "Pide que repitan la idea central de un argumento.", example: "I want to be sure I understand. Could you repeat your thesis statement?" },
        { item: "Could you spell 'convergence'?", explanation: "Pide que deletreen un término conceptual.", example: "Could you spell 'convergence'?" },
        { item: "What does 'reasoning from first principles' mean?", explanation: "Pide una aclaración de un método de razonamiento lógico.", example: "That sounds interesting. What does 'reasoning from first principles' mean?" }
    ],
    scenario: "Formulate your own 'tech thesis' about the future. It could be about AI, programming languages, work culture, or any other area of technology. Write a short paragraph outlining your thesis and your core reasoning.",
    speaking: "My thesis is that the traditional role of the 'software developer' will become obsolete. If we reason from first principles, AI is becoming increasingly capable of writing code. Therefore, the future role will be that of a 'system architect' or 'AI trainer', focusing on high-level design and guidance.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "bet on", explanation: "To risk money or your reputation on the success of something.", example: "I'm betting on decentralized technologies in the long run." },
    ],
    compoundWords: [
        { item: "thought experiment", explanation: "An exercise of the imagination used to explore the potential consequences of a principle or theory.", example: "Let's conduct a thought experiment: what if storage were free and infinitely fast?" },
        { item: "long-term bet", explanation: "An investment or strategic decision that is expected to pay off in the distant future.", example: "Our research in quantum computing is a long-term bet." }
    ],
    didYouKnow: "Elon Musk is a famous proponent of 'first principles thinking'. Instead of reasoning by analogy ('other rockets cost X, so ours will cost about the same'), he starts from the fundamental truths ('what are rockets made of? What is the market price of those materials?'). This allowed him to realize that rockets could be built for a fraction of the cost.",
    functionalChunks: {
        title: "Functional Chunks: Framing & Reframing Concepts",
        chunks: [
            { chunk: "The conventional way to look at this is...", usage: "To introduce a standard viewpoint before challenging it." },
            { chunk: "I'd like to propose a different framework for this problem.", usage: "To formally introduce your new conceptual model." },
            { chunk: "We need to reframe the question from 'Can we build it?' to 'Should we build it?'.", usage: "To shift the focus of a debate to a different level (e.g., from technical to ethical)." },
            { chunk: "This isn't a technical problem; it's a social one.", usage: "To reframe the category of the problem itself." }
        ]
    }
};
