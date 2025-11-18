import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "High-Context vs. Low-Context Cultures",
    grammar: {
        title: "Direct vs. Indirect Language",
        explanation: "Communication styles vary across cultures.\n\n- **Low-Context Cultures** (e.g., Germany, USA, Netherlands) value direct, explicit, and unambiguous communication. Feedback is often given straightforwardly. 'Your code has a bug here.'\n- **High-Context Cultures** (e.g., Japan, China, many Latin American and Arab countries) rely on implicit communication, non-verbal cues, and shared context. Feedback is often given indirectly to maintain harmony. 'Perhaps we could explore another way to structure this function for better readability.'",
        examples: ["**Low-Context**: 'This deadline is not feasible.'", "**High-Context**: 'This deadline might be challenging, given our current resources.'", "**Low-Context**: 'I disagree.'", "**High-Context**: 'I see your point, but I have a slightly different perspective.'"],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "In a high-context culture, feedback is often given ___ to maintain harmony.",
            options: ["directly", "indirectly", "loudly"],
            answer: "indirectly"
        }
    },
    vocabulary: [
        { item: "direct", explanation: "Stating something in a clear and honest way without being evasive.", example: "He gave me very direct feedback." },
        { item: "indirect", explanation: "Not saying something in a clear or direct way.", example: "Her feedback was very indirect, and I had to read between the lines." },
        { item: "harmony", explanation: "A state of peaceful agreement and cooperation.", example: "In some cultures, maintaining group harmony is more important than being direct." },
        { item: "explicit", explanation: "Clear and exact.", example: "Low-context communication is very explicit." },
        { item: "implicit", explanation: "Suggested but not communicated directly.", example: "In high-context cultures, much of the meaning is implicit." }
    ],
    scenario: "You need to give critical feedback to a colleague from a high-context culture. Write the feedback in a way that is polite, indirect, and focused on maintaining a good relationship.",
    speaking: "Your manager (from a low-context culture) says, 'This report is not good. Redo it.' A colleague (from a high-context culture) says, 'This is a good start. Perhaps you could add more data to support your conclusion.' Explain the difference in their feedback style.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "read between the lines", explanation: "To understand the real meaning of something even if it is not stated directly.", example: "You have to read between the lines to understand his feedback." }
    ],
    compoundWords: [
        { item: "communication style", explanation: "The way in which a person interacts and conveys information to others.", example: "It's important to adapt your communication style to your audience." }
    ],
    didYouKnow: "This concept isn't just about countries. Tech itself can be a low-context culture. Code must be explicit and unambiguous to work. However, the teams that write the code are made of people from diverse backgrounds, which is why understanding these differences is so important."
};
