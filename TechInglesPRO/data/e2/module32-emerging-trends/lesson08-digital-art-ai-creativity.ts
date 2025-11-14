import { Lesson } from '../../../../types';

export const lesson08: Lesson = {
    title: "Digital Art, AI & Extreme Creativity",
    grammar: {
        title: "Narrative, Creative Speculation & Process Explanation",
        explanation: "Use narrative language to describe the 'story' of an artwork, speculative language ('What if...') to explore creative possibilities, and process language to explain how it was made.",
        examples: [
            "This piece **tells the story of** the relationship between humans and machines.",
            "**What if** an AI could dream? This collection explores that question.",
            "The process **begins with** a simple text prompt, which the generative AI **then uses to** create an image."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ an AI could dream? This collection explores that question.",
            options: ["How", "Why", "What if"],
            answer: "What if"
        }
    },
    vocabulary: [
        { item: "NFT (Non-Fungible Token)", explanation: "(Recycled) A unique digital asset representing ownership, often used for digital art.", example: "The artist sold their work as an NFT." },
        { item: "digital art", explanation: "Artistic work that uses digital technology as part of the creative or presentation process.", example: "The museum has a new wing for digital art." },
        { item: "generative AI", explanation: "Artificial intelligence capable of generating new content, such as text, images, or music.", example: "This artwork was created using a generative AI." },
        { item: "creative process", explanation: "The process of having original ideas that have value.", example: "My creative process involves a collaboration with the AI." },
        { item: "exhibit", explanation: "(Recycled) A public display of works of art or items of interest.", example: "We are curating a virtual exhibit of AI-generated art." },
        { item: "curation", explanation: "The selection, organization, and presentation of content.", example: "The curation of the exhibit is as important as the art itself." },
        { item: "artistic disruption", explanation: "The act of using new technologies or ideas to fundamentally change how art is created, distributed, or valued.", example: "Generative AI is a form of artistic disruption that challenges our ideas of authorship." },
        { item: "creative ecosystem", explanation: "The network of creators, platforms, tools, and audiences that interact to produce and consume creative works.", example: "New AI tools are creating a whole new creative ecosystem." },
    ],
    scenario: "You are a digital artist. Design a virtual exhibition of your AI-generated artwork and prepare a presentation for a digital art fair. Explain your creative process and the theme of your collection.",
    speaking: "Participate in a panel on 'AI and Creativity'. Argue either for or against the idea that an AI can be truly 'creative'.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [
        { item: "prompt craft", explanation: "The art and skill of designing effective prompts for generative AI.", example: "Prompt craft is a new form of creativity." },
        { item: "virtual gallery", explanation: "A digital space for exhibiting artwork.", example: "The exhibit is hosted in a virtual gallery." }
    ],
    didYouKnow: "In 2018, the art collective Obvious sold an AI-generated portrait titled 'Edmond de Belamy' at Christie's auction house for $432,500. This was a landmark moment that brought the conversation about AI and art into the mainstream.",
};