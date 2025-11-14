import { Lesson } from '../../../../types';

export const lesson02: Lesson = {
    title: "Quantum Computing",
    grammar: {
        title: "Conditional Type 2 & Modals of Possibility",
        explanation: "To discuss theoretical concepts like quantum computing, use Conditional Type 2 for hypothetical situations and modals of possibility to talk about future impacts.\n\n- **Conditional Type 2**: 'If [past simple], ... would + verb'. Used for unlikely or hypothetical future events. 'If we **had** a large-scale quantum computer, we **would break** modern cryptography.'\n- **Modals of Possibility**: 'could', 'might', 'may'. Used to speculate about future outcomes. 'Quantum computing **could** revolutionize medicine.'",
        examples: [
            "If a quantum computer **were** available today, it **would render** most online security useless.",
            "This technology **might lead** to the discovery of new materials.",
            "We **could** simulate complex molecules, which is impossible for classical computers."
        ]
    },
    vocabulary: [
        { item: "quantum", explanation: "The minimum amount of any physical entity (physical property) involved in an interaction.", example: "The entire field is based on quantum mechanics." },
        { item: "qubit (quantum bit)", explanation: "The basic unit of quantum information. Unlike a classical bit, it can exist in a superposition of both 0 and 1.", example: "This processor has 53 qubits." },
        { item: "superposition", explanation: "The ability of a quantum system to be in multiple states at the same time.", example: "Superposition allows a qubit to hold more information than a classical bit." },
        { item: "entanglement", explanation: "A quantum phenomenon where two or more qubits become linked in a way that their fates are intertwined, no matter the distance separating them.", example: "Einstein called entanglement 'spooky action at a distance'." },
        { item: "algorithm", explanation: "(Recycled) In this context, a quantum algorithm like Shor's or Grover's.", example: "Shor's algorithm is a quantum algorithm for factoring numbers." },
        { item: "cryptography", explanation: "The practice and study of techniques for secure communication in the presence of third parties.", example: "The biggest threat of quantum computing is to modern cryptography." },
        { item: "quantum cryptography", explanation: "The science of exploiting quantum mechanical properties to perform cryptographic tasks. It offers a way to secure communication against quantum attacks.", example: "Quantum cryptography could be the solution to the threat posed by quantum computers." }
    ],
    scenario: "You are at a cybersecurity conference. Participate in a debate about the potential disruptive effects of quantum computing on modern cryptography and the urgency of developing post-quantum encryption.",
    speaking: "Prepare a 1-minute statement for a debate panel. Argue that the development of post-quantum cryptography is the most urgent task in cybersecurity today, using speculative language ('If a breakthrough were to happen...', 'It could lead to...').",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [
        { item: "post-quantum cryptography (PQC)", explanation: "Cryptographic algorithms that are thought to be secure against an attack by a quantum computer.", example: "We need to start migrating our systems to use post-quantum cryptography." },
        { item: "computational power", explanation: "The capacity of a computer to perform work.", example: "Quantum computers promise an exponential increase in computational power for certain problems." }
    ],
    didYouKnow: "Shor's algorithm, developed by Peter Shor in 1994, proves that a sufficiently powerful quantum computer could factor large numbers exponentially faster than any known classical algorithm. Since most modern encryption (like RSA) relies on the difficulty of factoring large numbers, Shor's algorithm is the primary reason quantum computing is considered a major threat to cybersecurity.",
    readingActivity: {
      title: "Reading: The Quantum Threat",
      text: "The security of the internet relies on cryptography, specifically on problems that are easy for computers to do in one direction but incredibly hard to reverse. For example, multiplying two large prime numbers is easy, but factoring the result back into the original primes is very difficult for a classical computer. This is the basis of RSA encryption.\n\nHowever, a quantum computer using Shor's algorithm could solve this factoring problem with ease. If a large-scale quantum computer were built, it would be able to break the encryption that protects our emails, bank transactions, and government secrets. This has led to a race to develop 'post-quantum cryptography' (PQC)—new encryption methods that are secure against both classical and quantum computers.",
      comprehensionQuestions: [
        { question: "What mathematical problem is RSA encryption based on?", answer: "The difficulty of factoring a large number back into its original prime numbers." },
        { question: "What is 'post-quantum cryptography'?", answer: "New encryption methods that are secure against both classical and quantum computers." }
      ]
    },
    listeningActivity: {
        title: "Listening: A Physics Podcast",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/e2_m32_l02_listening.mp3",
        transcript: "So, a classical bit is either a 0 or a 1. But a qubit, thanks to superposition, can be both 0 and 1 at the same time. It's only when you measure it that it 'collapses' into a definite state. And with entanglement, if you have two linked qubits, measuring one instantly tells you the state of the other, even if it's miles away. It's a completely different way of thinking about information.",
        comprehensionQuestions: [
            { question: "What is the key difference between a classical bit and a qubit?", answer: "A classical bit is either 0 or 1, while a qubit can be both at the same time due to superposition." },
            { question: "What happens when you measure a qubit?", answer: "It collapses into a definite state (either 0 or 1)." }
        ]
    }
};