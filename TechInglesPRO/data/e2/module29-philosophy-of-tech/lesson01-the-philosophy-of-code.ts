import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "The Philosophy of Code",
    grammar: {
        title: "Metaphorical & Analogical Language",
        explanation: "Discussions about the 'philosophy' of code often rely on metaphors and analogies to describe abstract qualities. The language becomes less about function and more about form, aesthetics, and values.\n\n- **Code as Craft**: 'Software craftsmanship', 'well-crafted code'.\n- **Code as Architecture**: 'Solid foundations', 'elegant design', 'architectural patterns'.\n- **Code as Writing**: 'Code should be readable', 'telling a story'.",
        examples: [
            "Good code is like a well-written poem; every line has a purpose and there are no superfluous words.",
            "He approaches software development not as an engineer, but as a **craftsman**.",
            "The **elegance** of this algorithm lies in its simplicity."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Comparing code to a 'well-written poem' is an example of using a ___.",
            options: ["metaphor", "command", "passive voice"],
            answer: "metaphor"
        }
    },
    vocabulary: [
        { item: "craftsmanship", explanation: "Skill in a particular craft; the quality of design and work shown in something made by hand.", example: "We value software craftsmanship over quick hacks." },
        { item: "elegance", explanation: "The quality of being pleasingly ingenious and simple; neatness.", example: "The elegance of the solution is impressive." },
        { item: "aesthetics", explanation: "A set of principles concerned with the nature and appreciation of beauty.", example: "There is a certain technical aesthetics to well-structured code." },
        { item: "ephemeral", explanation: "Lasting for a very short time.", example: "Is the code we write ephemeral, or does it have lasting value?" },
        { item: "legacy", explanation: "Something left or handed down from an ancestor or predecessor.", example: "What will be the legacy of the code you write?" },
        { item: "code ontology", explanation: "The philosophical study of the nature of being of code; questioning what code fundamentally 'is' (a text, a machine, a mathematical object).", example: "The debate over code ontology has implications for how we define authorship and ownership in AI-generated code." },
        { item: "Could you repeat the metaphor about code as writing?", explanation: "Pide que aclaren una comparación filosófica.", example: "Could you repeat the metaphor about code as writing? I find that interesting." },
        { item: "Could you spell 'ephemeral'?", explanation: "Pide que deletreen un término filosófico/avanzado.", example: "Could you spell 'ephemeral'?" },
        { item: "What do you mean by 'technical taste'?", explanation: "Pide una aclaración de un concepto subjetivo y abstracto.", example: "What do you mean by 'technical taste'? Isn't code just right or wrong?" }
    ],
    scenario: "You are being interviewed for a podcast about 'software craftsmanship'. The host asks you, 'Is programming an art or a science?' Formulate your answer, using metaphorical language.",
    speaking: "I believe programming is a unique blend of both. It's a science in its logic and precision, but it's an art in its structure and elegance. A great programmer is not just an engineer; they are a craftsman, shaping logic into something that is not only functional but also beautiful.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [
        { item: "technical taste", explanation: "A subjective sense of quality and elegance in technical solutions.", example: "Different senior engineers often have different technical tastes." },
        { item: "code quality", explanation: "(Recycled) A measure of the excellence of code. Here, it is discussed in a more philosophical, aesthetic sense.", example: "Code quality is not just about being bug-free; it's about clarity and elegance." }
    ],
    didYouKnow: "In modern global and inclusive English, using the singular 'they' as a default gender-neutral pronoun is standard practice ('A developer should test **their** code.'). This is crucial for writing documentation and communicating in diverse, international teams, ensuring everyone feels included.",
    readingActivity: {
        title: "Reading: On Software Craftsmanship",
        text: "Is software development a science or an art? I believe it is a craft. Like a master carpenter, a software craftsman cares not just about the final product, but how it is built. They choose their tools with care, value elegance and simplicity, and build things that are meant to last.\n\nThis approach is not about speed; it's about quality. A well-crafted piece of code is not just functional; it is also readable, maintainable, and a pleasure to work with. It tells a clear story. The legacy we leave behind as developers is not just the software we ship, but the quality of the code we write. It is a reflection of our technical taste and our professionalism.",
        comprehensionQuestions: [
            { question: "What is the main metaphor the author uses to describe a good developer?", answer: "A master carpenter or a craftsman." },
            { question: "According to the text, what are the qualities of 'well-crafted' code?", answer: "It is functional, readable, maintainable, and a pleasure to work with." }
        ]
    }
};