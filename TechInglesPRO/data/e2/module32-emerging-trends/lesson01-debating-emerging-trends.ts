import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "Web3 & Decentralized Finance (DeFi)",
    grammar: {
        title: "Future Tense & Speculation",
        explanation: "To discuss emerging trends, use future tenses and modals of speculation to project potential impacts and outcomes.\n\n- **Future Tense**: 'DeFi **will change** how we bank.'\n- **Modals of Speculation**: 'Web3 **might shift** power away from big tech.'\n- **Conditional Clauses**: '**If** Web3 becomes mainstream, it **will empower** individual users.'",
        examples: [
            "Decentralization **will be** a core principle of the next internet era.",
            "DeFi **could potentially create** a more open and accessible financial system.",
            "**If** smart contracts are secure, they **will build** trust in the system."
        ]
    },
    vocabulary: [
        { item: "Web3", explanation: "A vision for a new, decentralized version of the World Wide Web based on blockchains.", example: "Web3 aims to give users more control over their data." },
        { item: "blockchain", explanation: "(Recycled) A decentralized, immutable digital ledger used to record transactions.", example: "Blockchain technology is the foundation of Web3 and cryptocurrencies." },
        { item: "cryptocurrency", explanation: "A digital currency in which transactions are verified and records maintained by a decentralized system.", example: "Bitcoin and Ethereum are the most well-known cryptocurrencies." },
        { item: "DeFi (Decentralized Finance)", explanation: "A financial system built on blockchain technology, eliminating the need for traditional intermediaries like banks.", example: "DeFi platforms offer services like lending and borrowing through smart contracts." },
        { item: "innovation", explanation: "(Recycled) The introduction of something new, a new idea, method, or device.", example: "These trends represent a massive wave of innovation." },
        { item: "decentralization", explanation: "The transfer of control from a centralized entity (like a company or government) to a distributed network.", example: "Decentralization is the core philosophical idea behind Web3." },
        { item: "smart contract", explanation: "A self-executing contract with the terms of the agreement directly written into lines of code.", example: "DeFi protocols are powered by smart contracts on the Ethereum blockchain." },
        { item: "tokenization", explanation: "The process of converting rights to an asset into a digital token on a blockchain.", example: "Tokenization can be used to represent ownership of real estate or art." },
    ],
    scenario: "You are at an international innovation conference. Participate in a panel discussion titled 'The Next Decade of Disruption', where you must explain Web3 or DeFi and argue for its potential impact.",
    speaking: "Prepare a one-minute opening statement for the panel. Choose either Web3 or DeFi and explain what it is and why you believe it will be the most disruptive force in the next ten years.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "take off", explanation: "(Recycled) To become successful or popular very quickly.", example: "It's still too early to tell if DeFi will really take off with mainstream users." },
        { item: "pan out", explanation: "(Recycled) To develop in a particular way or be successful.", example: "Many Web3 projects are experimental; we'll see which ones pan out in the long run." }
    ],
    compoundWords: [
        { item: "paradigm shift", explanation: "(Recycled) A fundamental change in approach or underlying assumptions.", example: "Web3 represents a potential paradigm shift for the internet." }
    ],
    didYouKnow: "The concept of a 'smart contract' was first described by computer scientist Nick Szabo in 1994, long before Bitcoin or Ethereum existed. His classic analogy was a vending machine: you put in money (the input), and the machine automatically follows the programmed rules to give you a product (the output), without needing a human intermediary.",
    readingActivity: {
      title: "Reading: TechCrunch Article Snippet on DeFi",
      text: "While cryptocurrencies like Bitcoin are well-known, the real innovation in Web3 might be Decentralized Finance (DeFi). Proponents argue that by using smart contracts on a blockchain, DeFi can create a financial system that is more open, transparent, and accessible to everyone, without the need for traditional banks. However, the regulatory uncertainty and the technical complexity of these platforms remain significant hurdles to mainstream adoption.",
      comprehensionQuestions: [
        { question: "What technology does DeFi use to operate without traditional banks?", answer: "Smart contracts on a blockchain." },
        { question: "What are two hurdles mentioned for DeFi?", answer: "Regulatory uncertainty and technical complexity." }
      ]
    },
    listeningActivity: {
        title: "Listening: A Venture Capitalist's Pitch Analysis",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/e2_m32_l01_listening.mp3",
        transcript: "So the startup is building a DeFi platform. Their vision is to completely change the lending market. They believe smart contracts can make the process more transparent and efficient. It's a bold idea, and it could be hugely disruptive if it pans out. The big question is whether they can attract enough users to make the ecosystem viable.",
        comprehensionQuestions: [
            { question: "What kind of platform is the startup building?", answer: "A DeFi (Decentralized Finance) platform." },
            { question: "What is the 'big question' the speaker has about the startup?", answer: "Whether they can attract enough users to make the ecosystem viable." }
        ]
    }
};