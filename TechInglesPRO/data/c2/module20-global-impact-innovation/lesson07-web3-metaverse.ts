import { Lesson } from '../../../../types';

export const lesson07: Lesson = {
    title: "The Next Frontier: Web3, DeFi, & the Metaverse",
    grammar: {
        title: "Speculation & Future Projections",
        explanation: "Use future tenses (will, going to), modals of speculation (might, could, may), and conditional clauses (If...then) to debate the potential impact and trajectory of emerging technologies.",
        examples: [
            "Web3 **could potentially** decentralize the internet as we know it.",
            "If quantum computing becomes viable, it **will break** most current encryption methods.",
            "The metaverse **is going to require** a new paradigm for user interaction and digital ownership."
        ],
        commonMistakes: [
            {
                incorrect: "If quantum computing will become viable, it will break encryption.",
                correct: "If quantum computing becomes viable, it will break most current encryption methods.",
                explanation: "In a first conditional sentence (for a real future possibility), the 'if' clause uses the Present Simple ('becomes'), not 'will'."
            },
            {
                incorrect: "Web3 can potentially decentralize the internet.",
                correct: "Web3 could potentially decentralize the internet.",
                explanation: "'Can' implies a current ability. For future speculation and possibility, 'could' or 'might' are more appropriate and common."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "If quantum computing becomes viable, it ___ most current encryption methods.",
            options: ["breaks", "would break", "will break"],
            answer: "will break"
        }
    },
    vocabulary: [
        { item: "blockchain", explanation: "(Recycled) A decentralized, distributed digital ledger.", example: "Blockchain is the underlying technology of cryptocurrencies." },
        { item: "cryptocurrency", explanation: "A digital currency in which transactions are verified and records maintained by a decentralized system.", example: "Bitcoin and Ethereum are the most well-known cryptocurrencies." },
        { item: "DeFi (Decentralized Finance)", explanation: "A financial system built on blockchain technology that does not rely on central financial intermediaries.", example: "DeFi aims to create a more open and accessible financial system." },
        { item: "quantum computing", explanation: "(Recycled) A type of computing that uses the principles of quantum mechanics to perform calculations.", example: "Quantum computing has the potential to solve problems that are impossible for classical computers." },
        { item: "metaverse", explanation: "A virtual-reality space in which users can interact with a computer-generated environment and other users.", example: "Many companies are investing heavily in building the metaverse." },
        { item: "NFT (Non-Fungible Token)", explanation: "A unique digital asset that represents ownership of real-world items like art, music, or videos, stored on a blockchain.", example: "He sold his digital artwork as an NFT." },
        { item: "decentralization", explanation: "The transfer of control and decision-making from a centralized entity to a distributed network.", example: "Decentralization is a core principle of Web3." },
        { item: "smart contract", explanation: "A self-executing contract with the terms of the agreement directly written into code.", example: "DeFi applications are built using smart contracts on a blockchain." },
    ],
    scenario: "You are a venture capitalist evaluating a pitch for a new metaverse startup. Question the founder on their long-term vision, the viability of their technology, and how they plan to use NFTs for digital assets.",
    speaking: "Prepare a 1-minute pitch explaining why quantum computing will be the most disruptive technology of the next decade. Use speculative language to discuss its potential impact on industries like medicine and finance.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "catch on", explanation: "To become popular.", example: "It's still uncertain if the metaverse concept will truly catch on with the general public." },
        { item: "pan out", explanation: "To succeed or develop in a particular way.", example: "We'll have to wait and see how these new Web3 technologies pan out." }
    ],
    compoundWords: [
        { item: "virtual reality (VR)", explanation: "A simulated experience that can be similar to or completely different from the real world.", example: "VR headsets are essential for an immersive metaverse experience." },
        { item: "augmented reality (AR)", explanation: "An interactive experience of a real-world environment where the objects that reside in the real world are enhanced by computer-generated perceptual information.", example: "AR could overlay digital information onto the physical world." },
        { item: "digital asset", explanation: "Anything that exists in a digital format and comes with the right to use.", example: "NFTs are a way to prove ownership of a digital asset." }
    ],
    didYouKnow: "The term 'Metaverse' was coined by Neal Stephenson in his 1992 science fiction novel 'Snow Crash'. It described a persistent, shared virtual space that people could access through goggles and connect to a worldwide fiber-optic network.",
    readingActivity: {
        title: "Reading: The Metaverse Vision",
        text: "The vision for the metaverse is ambitious. It **is going to require** not just advances in VR and AR, but a whole new infrastructure for a persistent, shared digital world. Proponents believe the metaverse **will change** everything from work to socializing.\n\nHowever, it's still very early. This vision **might not pan out** as expected. If the user experience is not compelling, the concept **may not catch on** with a mainstream audience. The success of the metaverse **will depend** on whether companies can create truly engaging and interoperable virtual worlds.",
        comprehensionQuestions: [
            { question: "What is one thing the metaverse 'is going to require', according to the text?", answer: "A new infrastructure for a persistent, shared digital world." },
            { question: "According to the text, what will the success of the metaverse depend on?", answer: "Whether companies can create truly engaging and interoperable virtual worlds." }
        ]
    }
};