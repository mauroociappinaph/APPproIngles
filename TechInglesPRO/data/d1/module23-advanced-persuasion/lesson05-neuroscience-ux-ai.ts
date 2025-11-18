import { Lesson } from '@/types';

export const lesson05: Lesson = {
    title: "Applied Neuroscience in UX & Personalized AI",
    grammar: {
        title: "Presenting Findings & Data-Driven Insights",
        explanation: "When presenting neuro-UX research, use precise, scientific language to report findings and connect them to design decisions. Use data-focused language to communicate insights from psychometrics and neural feedback.",
        examples: [
            "The EEG data **reveals** a spike in cognitive load during the checkout process.",
            "Based on these psychometric findings, **we recommend** simplifying the user interface.",
            "This AI personalization engine **adapts** the content based on the user's real-time neural feedback."
        ],
        commonMistakes: [
            {
                incorrect: "The EEG data reveal a spike in cognitive load.",
                correct: "The EEG data reveals a spike in cognitive load.",
                explanation: "In scientific and technical reporting, 'data' is most commonly treated as an uncountable noun, so it takes a singular verb ('reveals')."
            },
            {
                incorrect: "Based on these findings, we recommend to simplify the UI.",
                correct: "Based on these psychometric findings, we recommend simplifying the user interface.",
                explanation: "The verb 'recommend' is followed by a gerund (-ing form) or a 'that' clause, not a 'to' infinitive."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The EEG data ___ a spike in cognitive load during the checkout process.",
            options: ["reveal", "reveals", "are revealing"],
            answer: "reveals"
        }
    },
    vocabulary: [
        { item: "neuroscience", explanation: "The scientific study of the nervous system.", example: "We are applying principles from neuroscience to our UX design." },
        { item: "cognitive UX", explanation: "A subfield of UX that uses knowledge of human cognitive processes to design more intuitive and effective user experiences.", example: "Cognitive UX helps us reduce the mental effort required to use our product." },
        { item: "AI personalization", explanation: "The use of artificial intelligence to create customized experiences for users.", example: "Our AI personalization engine suggests content based on your reading habits." },
        { item: "neural feedback", explanation: "Real-time data from a user's brain activity, often measured using EEG, used to adapt a system's behavior.", example: "The game's difficulty adjusts based on the player's neural feedback." },
        { item: "psychometrics", explanation: "The science of measuring mental capacities and processes.", example: "We use psychometrics to assess user personality traits for better personalization." }
    ],
    scenario: "Present a UX cognitive map or a neurodata dashboard to stakeholders.",
    speaking: "Prepare a talk for a global UX seminar or an onboarding for an AI wellbeing application.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [],
    didYouKnow: "Some advanced research in cognitive UX uses eye-tracking technology to see exactly where users are looking on a screen. This generates 'heatmaps' that provide powerful, data-driven insights into what captures a user's attention and what gets ignored."
};
