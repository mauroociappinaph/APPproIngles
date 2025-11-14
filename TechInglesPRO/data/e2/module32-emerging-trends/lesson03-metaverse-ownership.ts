import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "The Metaverse and Digital Ownership",
    grammar: {
        title: "Describing Virtual Environments & Future Trends",
        explanation: "Use future tenses ('will require', 'is going to be') and descriptive adjectives to talk about the metaverse. Frame discussions about ownership using possessives and abstract nouns.",
        examples: [
            "The metaverse **will require** immense computational power.",
            "An immersive virtual world **needs to be** both persistent and synchronous.",
            "**Users' ownership** of their digital assets **will be** a key feature."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "An immersive virtual world ___ both persistent and synchronous.",
            options: ["needs be", "need to be", "needs to be"],
            answer: "needs to be"
        }
    },
    vocabulary: [
        { item: "metaverse", explanation: "A collective virtual shared space, created by the convergence of virtually enhanced physical reality and physically persistent virtual space.", example: "Companies are investing billions to build their vision of the metaverse." },
        { item: "virtual reality (VR)", explanation: "A simulated experience that can be similar to or completely different from the real world.", example: "VR headsets are essential for an immersive metaverse experience." },
        { item: "augmented reality (AR)", explanation: "An interactive experience of a real-world environment where the objects that reside in the real world are enhanced by computer-generated perceptual information.", example: "AR could overlay digital information onto the physical world." },
        { item: "NFT (Non-Fungible Token)", explanation: "A unique digital asset stored on a blockchain, representing ownership of an item like art or a collectible.", example: "She sold her digital painting as an NFT for a high price." },
        { item: "digital asset", explanation: "Anything that exists in a digital format and comes with the right to use.", example: "NFTs are a way to prove ownership of a digital asset." },
        { item: "avatar", explanation: "A user's graphical representation or character in a virtual world.", example: "You can customize your avatar's appearance." },
        { item: "immersive", explanation: "Providing a sense of being completely surrounded by or involved in something.", example: "The goal is to create a truly immersive experience." },
        { item: "digital ownership", explanation: "The concept of having verifiable rights to a digital item, often proven via a blockchain.", example: "NFTs are a major step forward for digital ownership." },
        { item: "digital twin", explanation: "A virtual model designed to accurately reflect a physical object.", example: "We created a digital twin of the factory to run simulations." },
    ],
    scenario: "Debate the statement: 'True digital ownership, enabled by NFTs, is essential for the success of an open metaverse.'",
    speaking: "Prepare a short pitch for a metaverse platform. Explain what it is, what users can do there, and how they will own their digital items.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "log into", explanation: "To enter a virtual world or system.", example: "I'm going to log into the virtual world now." },
        { item: "hang out", explanation: "(Informal) To spend time relaxing or socializing in a virtual space.", example: "We can hang out in the virtual coffee shop later." }
    ],
    compoundWords: [
        { item: "virtual world", explanation: "A computer-simulated environment.", example: "Second Life was one of the earliest popular virtual worlds." },
        { item: "user-generated content", explanation: "Content created by users of a platform rather than the platform creators.", example: "The metaverse will be built on user-generated content." }
    ],
    didYouKnow: "The term 'Metaverse' was coined by Neal Stephenson in his 1992 science fiction novel 'Snow Crash'. It described a persistent, shared virtual space that people could access through goggles and connect to a worldwide fiber-optic network.",
    readingActivity: {
      title: "Reading: The Promise of an Open Metaverse",
      text: "Many companies are building their own 'walled garden' metaverses, where the company controls everything. However, many Web3 proponents advocate for an 'open metaverse' built on decentralized technology. In this vision, users would truly own their digital assets as NFTs and could move them between different virtual worlds. Your avatar, your digital clothes, and your virtual car would not be locked into a single platform. This interoperability is seen as essential for a truly free and creative digital future.",
      comprehensionQuestions: [
        { question: "What is a 'walled garden' metaverse?", answer: "One where a single company controls everything." },
        { question: "What does 'interoperability' mean in this context?", answer: "The ability to move digital assets and avatars between different virtual worlds." }
      ]
    },
    listeningActivity: {
        title: "Listening: A User's First VR Experience",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/e2_m32_l03_listening.mp3",
        transcript: "Okay, I'm logging into the virtual world now... Wow. This is incredible. My avatar is right in front of me. The environment is so immersive. I can see other people's avatars walking around. It really feels like I'm in a different place. I just bought a virtual jacket for my avatar using an NFT.",
        comprehensionQuestions: [
            { question: "What is the user's first impression of the virtual world?", answer: "He finds it incredible and immersive." },
            { question: "What did the user buy for his avatar?", answer: "A virtual jacket, using an NFT." }
        ]
    }
};