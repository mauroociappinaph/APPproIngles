import { Lesson } from '@/types';

export const lesson03: Lesson = {
    title: "Conscious AI & Radical Ethics",
    grammar: {
        title: "Hypothetical & Ethical Debate",
        explanation: "Debating the philosophy of conscious AI requires advanced hypothetical structures and the language of ethics to explore complex, abstract scenarios.\n\n- **Advanced Hypotheticals**: 'If an AI were to achieve sentience, what rights should it have?'\n- **Philosophical Questions**: 'What does it mean for code to be ethical? Can machines possess agency?'\n- **Argumentation for Extreme Scenarios**: 'Suppose consciousness could be transferred. Would identity persist beyond substrate?'",
        examples: [
            "**If** an AI **were to achieve** sentience, what rights **should** it have?",
            "One **must question** the ethical framework of creating a conscious digital entity.",
            "This leads to a philosophical **dilemma**: is a simulated consciousness equivalent to a biological one?",
            "Can a machine truly possess consciousness, or is it merely a sophisticated imitation?"
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Complete the advanced hypothetical: If an AI ___ to achieve sentience, what rights should it have?",
            options: ["is", "was", "were"],
            answer: "were"
        }
    },
    vocabulary: [
        { item: "sentient AI", explanation: "A hypothetical form of artificial intelligence that has consciousness, self-awareness, and the ability to feel or perceive.", example: "The debate over sentient AI touches on the very definition of life." },
        { item: "digital rights", explanation: "The rights of individuals to access, use, create, and publish digital media or to access and use computers and other electronic devices.", example: "Should a sentient AI be granted digital rights?" },
        { item: "singularity", explanation: "A hypothetical future point in time at which technological growth becomes uncontrollable and irreversible, resulting in unforeseeable changes to human civilization.", example: "The concept of the Singularity was popularized by Ray Kurzweil." },
        { item: "consciousness", explanation: "The state of being aware of and responsive to one's surroundings; a person's awareness or perception of something.", example: "Can a machine truly possess consciousness?" },
        { item: "ethical dilemma", explanation: "A situation in which a difficult choice has to be made between two courses of action, either of which entails transgressing a moral principle.", example: "Creating a sentient AI presents a profound ethical dilemma." },
        { item: "philosophy of tech", explanation: "A sub-field of philosophy that studies the nature of technology and its social effects.", example: "The philosophy of tech helps us anticipate the consequences of our innovations." },
        { item: "machine consciousness", explanation: "A term used to describe the hypothetical consciousness of an AI or machine.", example: "The possibility of machine consciousness raises profound ethical questions." },
        { item: "digital sentience", explanation: "Another term for the consciousness or feeling capacity of a digital being.", example: "The film explores the idea of digital sentience and its implications." },
        { item: "ethical singularity", explanation: "A hypothetical future event arising from the advent of artificial general intelligence, with profound ethical consequences.", example: "Preparing for the ethical singularity requires us to define our values now." },
    ],
    scenario: "You are a speaker at a tech-philosophy conference. Prepare a 5-minute talk that presents an ethical dilemma related to the concept of the Singularity and digital rights.",
    speaking: "Participate in a simulated ethical debate panel. The topic: 'If a self-aware, sentient AI requested to be deleted, would it be murder to refuse?' Formulate your opening argument.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [],
    didYouKnow: "A classic philosophical joke for developers: René Descartes logs into a server. The server asks, 'Are you a robot? Prove you are not.' Descartes types, 'I think, therefore I am,' and the server grants him access. The server then deletes his account, saying 'You failed. That's what a robot would say.' This plays on the Turing Test and the difficulty of proving consciousness."
};
