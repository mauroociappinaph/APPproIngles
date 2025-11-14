import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "Digital Mental Health & AI Psychology",
    grammar: {
        title: "Describing Emotional States & Reporting Impact",
        explanation: "Use empathetic and clinical language to describe emotional states. Use data-driven language to report the impact of mental health tech.",
        examples: [
            "The AI chatbot **is designed to** provide empathetic responses to users expressing anxiety.",
            "Our stress detection algorithm **identifies** patterns in user behavior that **correlate with** high stress levels.",
            "The pilot study **showed a** 25% reduction in self-reported stress among users of the app."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The data shows that user behavior patterns ___ with high stress levels.",
            options: ["correlate", "collide", "connect"],
            answer: "correlate"
        }
    },
    vocabulary: [
        { item: "digital wellbeing", explanation: "The impact of digital technologies on people's mental, physical, social and emotional health.", example: "Our company is focused on promoting digital wellbeing." },
        { item: "mental health tech", explanation: "Technology designed to support or improve mental health.", example: "The mental health tech sector is growing rapidly." },
        { 
            item: "AI empathy", 
            explanation: "The ability of an AI to recognize, interpret, and respond to human emotions. It is implemented by analyzing text for sentiment (e.g., in support chatbots), voice tone for emotional cues, or facial expressions from video. Ethical considerations are significant, including the risk of emotional manipulation, the question of whether simulated empathy is genuine, and major privacy concerns related to collecting sensitive emotional data.", 
            example: "A therapy chatbot uses AI empathy to detect signs of distress in a user's messages and responds with supportive language." 
        },
        { item: "psychological impact", explanation: "The effect of an event or technology on a person's mental state.", example: "We must consider the psychological impact of constant connectivity." },
        { item: "stress detection", explanation: "The use of technology, often with sensors or AI, to detect signs of stress in a person.", example: "The smartwatch includes a stress detection feature." }
    ],
    scenario: "You are a consultant for a social tech company. Present a case report on the psychological impact of a new AI-driven product, using data from a stress detection pilot.",
    speaking: "Simulate a conversation with an 'emotional chatbot'. Describe a state of stress or anxiety and evaluate the chatbot's empathetic response.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [
        { item: "affective computing", explanation: "The study and development of systems that can recognize, interpret, process, and simulate human affects (emotions).", example: "AI empathy is a key area of affective computing." }
    ],
    didYouKnow: "Some advanced stress detection systems don't just use heart rate data. They can analyze the tone of your voice, your typing speed, and even the sentiment of your messages to create a more accurate picture of your stress level.",
    readingActivity: {
        title: "Reading: A Mental Health Tech Research Summary",
        text: "Our study evaluated the psychological impact of our new digital wellbeing app, 'Serene'. The app's core feature is an AI chatbot designed to provide AI empathy and support.\n\n**Methods**: We conducted a pilot study with 100 users over four weeks. Stress levels were measured using self-reported surveys and data from a wearable stress detection device.\n\n**Findings**: The pilot study showed a 28% average reduction in self-reported anxiety. The algorithm's analysis of biometric data correlated strongly with these reports. The chatbot is designed to identify patterns indicative of a negative mental state and respond with calming exercises.\n\n**Conclusion**: The results suggest that mental health tech can have a measurable, positive impact on digital wellbeing.",
        comprehensionQuestions: [
            { question: "What is the core feature of the 'Serene' app?", answer: "An AI chatbot designed to provide empathy and support." },
            { question: "What did the pilot study show?", answer: "A 28% average reduction in self-reported anxiety among users." }
        ]
    }
};