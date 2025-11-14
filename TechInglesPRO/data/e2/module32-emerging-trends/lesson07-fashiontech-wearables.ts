import { Lesson } from '../../../../types';

export const lesson07: Lesson = {
    title: "FashionTech & Wearable Design",
    grammar: {
        title: "Describing Features & Product Life Narrative",
        explanation: "Use descriptive adjectives and the present simple to describe the features of a product. Use narrative tenses to tell the story of its design and creation.",
        examples: [
            "The smart fabric **is** breathable and water-resistant.",
            "The sensor **tracks** your heart rate in real-time.",
            "We **started** with a simple prototype and **iterated** on the design based on user feedback."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The sensor ___ your heart rate in real-time.",
            options: ["track", "tracks", "is tracking"],
            answer: "tracks"
        }
    },
    vocabulary: [
        { item: "smart fabrics", explanation: "Textiles that have technology woven into them.", example: "We are developing smart fabrics that can monitor your health." },
        { item: "wearable", explanation: "A category of electronic devices that can be worn as accessories.", example: "Smartwatches and fitness trackers are popular wearables." },
        { item: "fashion design", explanation: "The art of applying design, aesthetics, and natural beauty to clothing and its accessories.", example: "This project combines fashion design with cutting-edge technology." },
        { item: "sensor", explanation: "(Recycled) A device that detects or measures a physical property.", example: "The jacket has integrated temperature sensors." },
        { item: "user experience", explanation: "(Recycled) The overall experience of a person using a product.", example: "The user experience of a wearable is just as important as its technology." }
    ],
    scenario: "You are a designer at a FashionTech startup. Present your new 'smart jacket' product at an international fashion week panel. Describe its features, the technology behind it, and the user experience it provides.",
    speaking: "Pitch a new wearable device to a group of investors. Focus on the problem it solves and its unique design.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "user-centric design", explanation: "A design process that focuses on the needs and wants of the user.", example: "Our company follows a user-centric design philosophy." }
    ],
    didYouKnow: "Some smart fabrics can change color based on the wearer's mood or the environment. This is achieved by embedding thermochromic or photochromic materials into the textile, which react to changes in temperature or light.",
};