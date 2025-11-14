import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "Formulating & Defending a Tech Thesis",
    grammar: {
        title: "Language of Conviction & Logical Argumentation",
        explanation: "A 'tech thesis' is a strong, arguable claim about the future of technology. Defending it requires a language of conviction, supported by logical reasoning.\n\n- **Declarative Statements**: Use strong, confident statements. 'The future of software is [X].'\n- **Reasoning from First Principles**: 'If we accept that [fundamental truth], then it logically follows that [conclusion].'\n- **Concession and Rebuttal**: Acknowledge a counter-argument before refuting it. 'While it is true that [counter-argument], this overlooks the fact that...'",
        examples: [
            "**My thesis is that** the next decade will be defined not by new programming languages, but by new ways of collaborating on code.",
            "**If we reason from first principles**, we know that humans seek efficiency. **Therefore**, any technology that eliminates tedious work will eventually be adopted.",
            "**While one might argue** that this is too complex for mainstream adoption, **I contend that** the same was said about the internet itself in the early 90s."
        ],
        commonMistakes: [
            {
                incorrect: "My thesis is, the next decade will be defined by...",
                correct: "My thesis is that the next decade will be defined by...",
                explanation: "When introducing a thesis as a noun clause, it's more formal and grammatically correct to use 'that' to connect the clause to the main sentence."
            },
            {
                incorrect: "If we reason from first principles, so any technology that eliminates work will be adopted.",
                correct: "If we reason from first principles, ... Therefore, any technology that eliminates work will be adopted.",
                explanation: "Avoid using 'so' to connect a long chain of reasoning. Use a stronger, more formal discourse marker like 'Therefore' or 'Thus' to introduce the conclusion."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "My thesis is ___ the next decade will be defined by new ways of collaborating on code.",
            options: ["if", "that", "so"],
            answer: "that"
        }
    },
    vocabulary: [
        { item: "thesis", explanation: "A statement or theory that is put forward as a premise to be maintained or proved.", example: "His thesis is that all software will eventually become a commodity." },
        { item: "first principles", explanation: "A basic proposition or assumption that cannot be deduced from any other proposition or assumption.", example: "To develop a strong thesis, you must reason from first principles." },
        { item: "inevitable", explanation: "Certain to happen; unavoidable.", example: "He argues that the shift to remote work was inevitable." },
        { item: "contend", explanation: "To assert something as a position in an argument.", example: "I would contend that security is more important than performance in this case." },
        { item: "premise", explanation: "(Recycled) A previous statement from which another is inferred or follows as a conclusion.", example: "The entire argument is based on a flawed premise." },
    ],
    scenario: "Formulate your own 'tech thesis' about the future of AI, programming, or work culture. Write a short abstract for a paper outlining your thesis and your core reasoning, including a potential counter-argument and your rebuttal.",
    speaking: "My thesis is that the traditional role of the 'software developer' will become obsolete. If we reason from first principles, AI is becoming increasingly capable of writing code. Therefore, the future role will be that of a 'system architect' or 'AI trainer', focusing on high-level design and guidance.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "bet on", explanation: "To risk money or your reputation on the success of something.", example: "I'm betting on decentralized technologies in the long run." },
    ],
    compoundWords: [
        { item: "thought experiment", explanation: "An exercise of the imagination used to explore the potential consequences of a principle or theory.", example: "Let's conduct a thought experiment: what if storage were free and infinitely fast?" },
        { item: "logical fallacy", explanation: "A flaw in reasoning that renders an argument invalid.", example: "The 'straw man' argument is a common logical fallacy." }
    ],
    didYouKnow: "Elon Musk is a famous proponent of 'first principles thinking'. Instead of reasoning by analogy ('other rockets cost X, so ours will cost about the same'), he starts from the fundamental truths ('what are rockets made of? What is the market price of those materials?'). This allowed him to realize that rockets could be built for a fraction of the cost.",
    readingActivity: {
        title: "Reading: A Tech Thesis Abstract",
        text: "**Thesis**: The future of user interfaces is not graphical, but conversational.\n\n**Argument**: My thesis is that graphical user interfaces (GUIs) are a temporary phase in human-computer interaction. If we reason from first principles, humans have communicated through language for millennia; it is our most natural interface. The rise of powerful LLMs makes conversational interfaces viable for the first time.\n\n**Counter-Argument & Rebuttal**: While one might argue that GUIs are better for complex, visual tasks, I contend that this overlooks the potential of multimodal conversational AIs that can understand and generate visual information as part of the conversation. The shift is, in my view, inevitable.",
        comprehensionQuestions: [
            { question: "What is the author's main thesis?", answer: "That the future of user interfaces is conversational, not graphical." },
            { question: "What is the 'first principle' the author uses to support the argument?", answer: "That language is the most natural human interface." }
        ]
    }
};