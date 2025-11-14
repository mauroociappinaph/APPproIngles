import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Organizational Health & Transformation",
    grammar: {
        title: "Passive Voice for Processes & Diplomatic Language",
        explanation: "To describe organizational processes, use the passive voice for an objective tone ('A new feedback loop **was designed**...'). For sensitive topics like performance, use diplomatic 'hedging' language to soften the message ('It appears there might be a gap in...').",
        examples: [
            "The new feedback loop **was designed to** improve knowledge transfer.",
            "It **seems we could** improve alignment between our cross-functional teams.",
            "This initiative **is intended to** foster greater psychological safety."
        ],
        commonMistakes: [
            {
                incorrect: "We designed the new feedback loop to improve knowledge transfer.",
                correct: "The new feedback loop was designed to improve knowledge transfer.",
                explanation: "When formally describing a process or an organizational change, the passive voice is often preferred as it sounds more objective by focusing on the action, not the people who did it."
            },
            {
                incorrect: "This initiative intends to foster safety.",
                correct: "This initiative is intended to foster greater psychological safety.",
                explanation: "Using the passive form 'is intended to' is a more formal and common way to state the purpose of an initiative. Also, be specific with terminology ('greater psychological safety')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "This initiative ___ to foster greater psychological safety.",
            options: ["intends", "was intended", "is intended"],
            answer: "is intended"
        }
    },
    vocabulary: [
        { item: "psychological safety", explanation: "A shared belief that the team is safe for interpersonal risk-taking without fear of negative consequences.", example: "High psychological safety allows team members to admit mistakes and ask questions." },
        { item: "succession planning", explanation: "A process for identifying and developing new leaders to replace old ones when they leave, retire or are promoted.", example: "Succession planning is key for long-term organizational stability." },
        { item: "diversity & inclusion (D&I)", explanation: "Policies and practices that ensure people from all backgrounds are represented, feel welcome, and are treated fairly.", example: "Our D&I initiative has improved team innovation." },
        { item: "performance review", explanation: "A formal assessment, typically annual or quarterly, of an employee's job performance.", example: "The new performance review process includes 360° feedback." },
        { item: "feedback loop", explanation: "A system for gathering, sharing, and acting on feedback to create continuous improvement.", example: "We need to create a tighter feedback loop between engineering and sales." },
        { item: "knowledge transfer", explanation: "The process of sharing critical information and expertise from one person or team to another.", example: "When a senior developer leaves, effective knowledge transfer is crucial." },
        { item: "all-hands meeting", explanation: "A company-wide meeting, also known as a 'town hall', for sharing important updates.", example: "The new strategy will be announced at the next all-hands meeting." },
        { item: "pulse survey", explanation: "A short, frequent survey to measure employee engagement or sentiment.", example: "The results from the latest pulse survey indicate a need for better communication." },
        { item: "playbook", explanation: "A set of rules or suggestions that are considered to be suitable for a particular activity, job, or situation.", example: "We have a playbook for onboarding new engineering managers." },
    ],
    scenario: "You are a 'People & Culture' leader. Present a new organizational initiative at an all-hands meeting to improve employee engagement, based on recent 'pulse survey' results.",
    speaking: "Based on our latest pulse survey, it appears we could improve knowledge transfer between teams. Therefore, a new mentorship program is being implemented. The goal is to improve employee retention by fostering a culture of continuous learning and psychological safety.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "360° feedback", explanation: "A feedback process where an employee receives confidential, anonymous feedback from the people who work around them, including their manager, peers, and direct reports.", example: "We are introducing 360° feedback for all team leads." },
    ],
    didYouKnow: "High-performing teams, as identified in Google's 'Project Aristotle' study, have one thing in common above all else: psychological safety. It's the foundation for trust, open communication, and innovation.",
    functionalChunks: {
        title: "Functional Chunks: Driving Organizational Change",
        chunks: [
            { chunk: "drive change", usage: "To cause a fundamental shift or transformation in an organization." },
            { chunk: "align incentives", usage: "To ensure that the rewards system (e.g., bonuses, promotions) encourages the desired behaviors and outcomes." },
            { chunk: "close the loop", usage: "To follow up on feedback that was given, and communicate the actions or decisions that were made as a result." }
        ]
    },
    readingActivity: {
        title: "Reading: A Company Announcement",
        text: "Subject: Announcing our new Mentorship Program\n\nHi Team,\n\nBased on feedback from our recent pulse survey, it has become clear that we can improve knowledge transfer across the company. It seems there is a desire for more opportunities for growth.\n\nTherefore, a new company-wide mentorship program **is being launched** next month. This initiative **is intended to** foster a culture of learning and improve career development opportunities for everyone. More details **will be shared** at the next all-hands meeting. We believe this program is a crucial step in strengthening our organizational health.",
        comprehensionQuestions: [
            { question: "What was the reason for creating the new mentorship program?", answer: "Feedback from a pulse survey indicated a desire for better knowledge transfer and more growth opportunities." },
            { question: "What is the stated intention of the new initiative?", answer: "To foster a culture of learning and improve career development opportunities." }
        ]
    }
};