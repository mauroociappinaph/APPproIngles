import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "Interstellar Exploration & Theoretical Physics",
    grammar: {
        title: "Advanced Scientific Reporting & Speculative Scenarios",
        explanation: "For frontier science, language must be precise for reporting and flexible for speculation. This involves:\n\n- **Scientific Reporting**: Using an objective, formal tone, often with the passive voice ('It is hypothesized that...').\n- **Speculative Scenarios**: Employing advanced conditionals and modals to explore possibilities ('Were we to discover X, it would imply Y...', 'This might conceivably lead to...').\n- **Ethical Debate**: Using formal language for moral reasoning ('We have an obligation to consider...', 'One must question the ethics of...').",
        examples: [
            "It **is theorized that** a stable wormhole **could be created** under specific quantum conditions.",
            "**Were we to** establish contact, the long-term societal **ramifications would be** incalculable.",
            "We **must consider** the ethical protocols before initiating any interstellar communication."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "A formal way to start a hypothetical for a future scenario is: '___ we to establish contact...'",
            options: ["If", "When", "Were"],
            answer: "Were"
        }
    },
    vocabulary: [
        { item: "wormhole", explanation: "A hypothetical connection between widely separated regions of space-time.", example: "The probe will attempt to transit the wormhole." },
        { item: "relativity", explanation: "Einstein's theory describing how gravity is a property of curved space-time.", example: "We must account for the effects of relativity on our measurements." },
        { item: "quantum physics", explanation: "The study of matter and energy at the most fundamental level.", example: "The drive's functionality is based on principles of quantum physics." },
        { item: "dimension", explanation: "A property of space; extension in a given direction.", example: "The theory postulates the existence of extra dimensions." },
        { item: "time dilation", explanation: "The difference in elapsed time as measured by two clocks, due to relative velocity or gravity.", example: "Due to time dilation, the crew will age slower than people on Earth." },
        { item: "gravity", explanation: "The force that attracts a body toward any other physical body having mass.", example: "The ship uses an artificial gravity generator." },
        { item: "singularity", explanation: "A point in space-time where the laws of physics cease to exist, as in a black hole.", example: "Approaching the singularity is extremely dangerous." },
        { item: "interstellar communication", explanation: "Communication between different star systems.", example: "Latency makes real-time interstellar communication impossible." },
        { item: "multiverse", explanation: "A hypothetical set of infinite possible universes.", example: "Each decision could theoretically create a new branch in the multiverse." },
        { item: "AI mission protocols", explanation: "The set of rules governing an AI's behavior on an exploratory mission.", example: "The AI mission protocols include a non-interference directive." },
        { item: "Could you repeat the point about time dilation?", explanation: "Pide que repitan una parte de una explicación científica compleja.", example: "Could you repeat the point about time dilation? I'm not sure I understood the effect." },
        { item: "Could you spell 'multiverse'?", explanation: "Pide que deletreen un término de física teórica.", example: "Could you spell 'multiverse'?" },
        { item: "What is a 'singularity' in physics?", explanation: "Pide una definición de un concepto de física fundamental.", example: "I've heard that word in movies. What is a 'singularity' in actual physics?" }
    ],
    scenario: "You are on an international ethics committee debating the AI mission protocols for the first probe to be sent through a newly discovered stable wormhole. Discuss the 'Prime Directive': should the AI make contact with potential extraterrestrial intelligence, or only observe?",
    speaking: "Formulate a brief statement for a scientific panel, speculating on the technological requirements for establishing stable interstellar communication, considering the effects of time dilation based on Einstein's theory of relativity.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "iron out", explanation: "To resolve by discussion; settle or smooth out.", example: "We need to iron out the details of the AI's decision-making matrix." },
        { item: "branch off", explanation: "To diverge from a main path or line.", example: "If the multiverse theory is correct, a new universe could branch off at every quantum event." }
    ],
    compoundWords: [
        { item: "thought experiment", explanation: "An exercise of the imagination to explore the consequences of a theory.", example: "Let's conduct a thought experiment about the paradoxes of time travel." },
        { item: "prime directive", explanation: "A guiding principle that is not to be violated. (Popularized by Star Trek)", example: "The mission's prime directive is non-interference." }
    ],
    didYouKnow: "The Drake Equation is a famous formula created by astronomer Frank Drake in 1961. It's a probabilistic argument used to estimate the number of active, communicative extraterrestrial civilizations in the Milky Way galaxy. It's a great example of a 'thought experiment' used in science.",
    functionalChunks: {
        title: "Functional Chunks: Debating Frontier Science",
        chunks: [
            { chunk: "From a relativistic standpoint...", usage: "To frame an argument within the context of relativity." },
            { chunk: "The ethical imperative must be...", usage: "To state a strong moral or ethical position." },
            { chunk: "Hypothetically, if we were to encounter...", usage: "To begin a speculative scenario." },
            { chunk: "That premise rests on the assumption that...", usage: "To challenge the underlying assumption of an argument." },
            { chunk: "How do we reconcile that with the possibility of a multiverse?", usage: "To introduce a complex counter-argument or related concept." }
        ]
    }
};
