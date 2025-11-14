import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Biohacking & Neurotechnology",
    grammar: {
        title: "Reporting Experiment Findings & Speculative Ethics Debate",
        explanation: "Use objective, scientific language to report findings. Use speculative language ('What if...?') and modals of obligation ('We must consider...') for ethical debates.",
        examples: [
            "The experiment **demonstrated** a 15% increase in cognitive performance.",
            "**What if** cognitive enhancement becomes a product? **Should** it be regulated?",
            "We **must consider** the ethical implications of brain-computer interfaces."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To start a speculative ethics debate, you could ask: '___ cognitive enhancement becomes a product?'",
            options: ["What if", "How", "Why"],
            answer: "What if"
        }
    },
    vocabulary: [
        { item: "brain-computer interface (BCI)", explanation: "A direct communication pathway between an enhanced or wired brain and an external device.", example: "Neuralink is developing a high-bandwidth brain-computer interface." },
        { item: "neurofeedback", explanation: "A type of biofeedback that uses real-time displays of brain activity to teach self-regulation of brain function.", example: "Neurofeedback is used to treat conditions like ADHD." },
        { item: "biohacker", explanation: "A person who uses technology to experiment with their own body and biology.", example: "The biohacker implanted a chip in his hand." },
        { item: "cognitive enhancement", explanation: "The use of drugs, technology, or other means to improve cognitive functions like memory, attention, or creativity.", example: "The debate over cognitive enhancement is complex." },
        { item: "neuroenhancement", explanation: "The use of neurotechnologies to improve cognitive, affective, or sensory-motor functions.", example: "Ethicists are debating the future of neuroenhancement." },
        { item: "consciousness transfer", explanation: "The hypothetical process of transferring a conscious mind from a biological brain to a computer.", example: "Consciousness transfer is a staple of science fiction, but some futurists believe it may be possible." },
        { item: "ethics", explanation: "(Recycled) Moral principles that govern a person's behavior.", example: "The ethics of biohacking are a controversial topic." }
    ],
    scenario: "You are on an international neurotech panel. Present the findings of a recent experiment and then participate in a debate about the ethics of biohacking and neuroenhancement.",
    speaking: "Prepare a one-minute opening statement for a debate on the ethics of cognitive enhancement. Should it be available to everyone, or only for therapeutic purposes?",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [
        { item: "human enhancement", explanation: "The use of technology to improve human capabilities.", example: "Brain-computer interfaces are a form of human enhancement." }
    ],
    didYouKnow: "The field of neurotechnology is not just science fiction. Companies like Neuralink are actively developing implantable brain-computer interfaces with the initial goal of helping people with paralysis control devices with their thoughts.",
};