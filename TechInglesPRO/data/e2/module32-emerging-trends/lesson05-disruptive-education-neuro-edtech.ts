import { Lesson } from '../../../../types';

export const lesson05: Lesson = {
    title: "Disruptive Education & Neuro-EdTech",
    grammar: {
        title: "Instructional Design & Future Speculation",
        explanation: "Use instructional language to design learning experiences and speculative language to discuss the future of education.",
        examples: [
            "The adaptive tutoring system **will adjust** the difficulty based on the student's performance.",
            "By the end of this module, learners **will be able to**...",
            "A metaverse classroom **could provide** immersive learning experiences that are not possible today."
        ]
    },
    vocabulary: [
        { item: "blended learning", explanation: "An educational model that combines online digital media with traditional classroom methods.", example: "Our university is adopting a blended learning approach." },
        { item: "neuroeducation", explanation: "A field that combines neuroscience, psychology, and education to create more effective teaching methods.", example: "Neuroeducation helps us understand how the brain learns best." },
        { item: "metaverse classroom", explanation: "A virtual reality space where students and teachers can interact in an immersive, simulated environment.", example: "We are developing a prototype for a metaverse classroom for medical students." },
        { item: "adaptive tutoring", explanation: "An AI-powered educational system that provides personalized instruction and feedback to students.", example: "The adaptive tutoring system identifies each student's weaknesses and provides targeted exercises." },
        { item: "learning analytics", explanation: "The measurement, collection, analysis, and reporting of data about learners and their contexts, for purposes of understanding and optimizing learning.", example: "We use learning analytics to improve our course content." }
    ],
    scenario: "You are at an international education board meeting. Present a proposal for a 'metaverse classroom' pilot program, speculating on its future impact on learning outcomes.",
    speaking: "Simulate a demo of an AI adaptive tutoring system. Explain how it uses learning analytics to personalize the educational experience for each student.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "learning outcome", explanation: "A statement that describes what a student will be able to do at the end of a course or module.", example: "The learning outcomes for this lesson are clearly defined." }
    ],
    didYouKnow: "Adaptive tutoring systems have roots in the 1970s with early AI research. Modern systems can adapt not just the difficulty of questions, but also the style of explanation (e.g., visual vs. text-based) to match a student's individual learning preference.",
};
