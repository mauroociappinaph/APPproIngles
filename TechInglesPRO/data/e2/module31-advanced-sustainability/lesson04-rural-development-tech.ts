import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "Tech for Rural & Marginalized Communities",
    grammar: {
        title: "Impact Reporting & Technical Project Writing",
        explanation: "When reporting on community-impact projects, use clear, data-driven language to show results. Use instructional language to write project documentation for local implementation.",
        examples: [
            "The implementation of the solar devices **resulted in** a 40% increase in study hours for children.",
            "This edtech platform **is designed to** operate in low-bandwidth environments.",
            "Our report **demonstrates** a measurable improvement in community health outcomes."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The implementation of the solar devices ___ a 40% increase in study hours.",
            options: ["resulted in", "designed to", "demonstrates"],
            answer: "resulted in"
        }
    },
    vocabulary: [
        { item: "rural tech", explanation: "Technology specifically designed or adapted for use in rural areas.", example: "Our NGO specializes in developing sustainable rural tech." },
        { item: "healthtrack", explanation: "A system, often mobile-based, for tracking health data or providing remote medical services.", example: "The HealthTrack app allows for remote diagnosis of common illnesses." },
        { item: "edtech rural", explanation: "Educational technology designed for rural schools, often focusing on offline access and low-power devices.", example: "Our EdTech Rural platform is used in over 200 remote schools." },
        { item: "solar device", explanation: "An electronic device powered by solar energy.", example: "We are distributing solar-powered tablets to students." },
        { item: "remote diagnosis", explanation: "The process of diagnosing a patient who is not physically present.", example: "Telemedicine makes remote diagnosis possible for rural communities." },
        { item: "community impact", explanation: "The measurable effect of a project on a community.", example: "We need to write a report on the project's community impact." }
    ],
    scenario: "You work for an international NGO. Prepare a project report for a rural EdTech initiative you implemented. Include data on its community impact and present it as if you were speaking to potential donors.",
    speaking: "Participate in a simulated 'innovation for development' panel. Present a brief overview of a technology project (e.g., a solar-powered healthtrack device) and explain its potential impact on a marginalized community.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [],
    didYouKnow: "Many impactful rural tech projects focus on 'appropriate technology'—technology that is small-scale, locally manageable, and suited to the specific cultural and environmental context of the community it's intended to serve.",
};