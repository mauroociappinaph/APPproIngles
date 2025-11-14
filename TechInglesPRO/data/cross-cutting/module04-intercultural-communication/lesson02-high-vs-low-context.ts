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
    didYouKnow: "This concept isn't just about countries. Tech itself can be a low-context culture. Code must be explicit and unambiguous to work. However, the teams that write the code are made of people from diverse backgrounds, which is why understanding these differences is so important.",
    readingActivity: {
        title: "Reading: Two Feedback Styles",
        text: "**Scenario**: A junior developer has submitted code that is not efficient.\n\n**Manager A (Low-Context)**: 'This code is not efficient. You have used a 'for' loop where a 'map' function would be better. Please refactor it.'\n\n**Manager B (High-Context)**: 'Thanks for submitting this. It's a good first version. I was wondering if we could explore a more functional approach here? For example, using a 'map' function might make the code a bit more concise. What are your thoughts?'",
        comprehensionQuestions: [
            { question: "Which manager gives direct, explicit instructions?", answer: "Manager A (Low-Context)." },
            { question: "How does Manager B soften the feedback?", answer: "By starting with praise, using 'I was wondering if...', and asking for the developer's opinion ('What are your thoughts?')." }
        ]
    },
    listeningActivity: {
        title: "Listening: A Cross-Cultural Meeting",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m04_l02_listening.mp3",
        transcript: "Manager (low-context): 'So, do we all agree to move forward with this plan?'\n(Silence from the team)\nManager: 'Okay, great. Let's proceed.'\nLater, a team member from a high-context culture explains to a colleague: 'I did not agree, but I did not want to cause a conflict in the meeting. In my culture, silence often means disagreement, not agreement.'",
        comprehensionQuestions: [
            { question: "How did the manager interpret the team's silence?", answer: "As agreement." },
            { question: "What did silence actually mean for the team member from a high-context culture?", answer: "Disagreement." }
        ]
    },
    pronunciationClinic: {
        title: "Pronunciation Clinic: Sounding More Indirect",
        explanation: "To sound more indirect and polite, you can use a softer tone of voice, a slightly slower pace, and rising intonation on your suggestions, making them sound more like questions than commands.",
        examples: [
            { term: "This is wrong. ↘", phonetic: "", tip: "Direct and falling. Can sound confrontational." },
            { term: "I was wondering if this is the best approach? ↗", phonetic: "", tip: "Softer, slower, and rising. Sounds much more collaborative." }
        ]
    },
    functionalChunks: {
        title: "Functional Chunks: Giving Indirect Feedback",
        chunks: [
            { chunk: "I was wondering if we could...", usage: "A very common and polite way to introduce a suggestion." },
            { chunk: "Perhaps we could consider...", usage: "A formal and indirect way to propose an alternative." },
            { chunk: "I might be missing something, but...", usage: "To soften a criticism by suggesting your own understanding might be incomplete." },
            { chunk: "What are your thoughts on...?", usage: "To ask for an opinion, which is more collaborative than giving a command." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "An American manager giving direct feedback.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m04_l02_accent_us.mp3",
        transcript: "This is wrong. The requirements were explicit. We need to fix this by tomorrow."
      },
      {
        accent: "British English (UK)",
        speakerBio: "A British manager giving indirect feedback.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m04_l02_accent_uk.mp3",
        transcript: "That's an interesting approach. I wonder if perhaps we might consider another option that's a bit more aligned with the project goals?"
      },
      {
        accent: "German English (DE)",
        speakerBio: "A German manager giving direct feedback.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m04_l02_accent_de.mp3",
        transcript: "Your analysis is incorrect. The data is not supporting your conclusion. Please do it again."
      }
    ]
};