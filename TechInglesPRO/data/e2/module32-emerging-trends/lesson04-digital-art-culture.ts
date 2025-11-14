import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "Technology for Global Art & Culture",
    grammar: {
        title: "Describing Preservation & Creative Narration",
        explanation: "To communicate about digital art and cultural heritage, use descriptive language for preservation techniques, narrative tenses for storytelling, and instructional language for interactive elements.",
        examples: [
            "The 3D model **preserves** the artifact in a high-fidelity digital format.",
            "This interactive installation **allows** users to explore the history of the piece.",
            "The NFT's metadata **provides** a verifiable record of the artwork's provenance."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "This interactive installation ___ users to explore the history of the piece.",
            options: ["allow", "is allowing", "allows"],
            answer: "allows"
        }
    },
    vocabulary: [
        { item: "museum tech", explanation: "Technology used to enhance the museum experience, from interactive exhibits to digital archives.", example: "Our team specializes in developing immersive museum tech." },
        { item: "preservation", explanation: "The act of keeping something in its original state or in good condition.", example: "Digital preservation is crucial for protecting our cultural heritage." },
        { item: "NFT culture", explanation: "The community and practices surrounding Non-Fungible Tokens, especially in the art world.", example: "NFT culture has created a new market for digital artists." },
        { item: "exhibit", explanation: "An object or collection of objects on public display in a museum or gallery.", example: "We are designing a virtual reality exhibit for the new collection." },
        { item: "digital heritage", explanation: "Cultural heritage that is created in a digital form, or has been digitized.", example: "This project aims to protect and share our national digital heritage." },
        { item: "interactive installation", explanation: "An art piece that involves the spectator in a way that allows the art to be reciprocally experienced.", example: "The interactive installation responds to the visitor's movements and sounds." }
    ],
    scenario: "You are part of an interdisciplinary team pitching a new digital museum project to an international cultural foundation. Your role is to present the technological aspects, including the use of NFTs for provenance and an interactive virtual exhibit.",
    speaking: "Present a brief concept for a virtual, interactive exhibition on a historical theme. Explain how technology would be used to create an engaging experience for a global audience.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [],
    didYouKnow: "Many museums are using 3D scanning and photogrammetry to create high-fidelity 'digital twins' of their artifacts. This not only helps with preservation and academic research but also allows them to create immersive virtual exhibits accessible to anyone in the world.",
};