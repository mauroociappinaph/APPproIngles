import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "Global Coalitions & Digital Diplomacy",
    grammar: {
        title: "Advocacy, Project Pitch, & Accountability Reporting",
        explanation: "Use persuasive language for advocacy, structured 'problem-solution' formats for pitching, and clear, data-driven language for accountability reports.",
        examples: [
            "We **advocate for** open access to information as a fundamental digital right.",
            "Our project **aims to solve** the problem of cross-border regulation by creating a common framework.",
            "The impact report **shows a 50% increase** in digital literacy in the target region."
        ],
        commonMistakes: [
            {
                incorrect: "Our project aims to solving the problem...",
                correct: "Our project aims to solve the problem...",
                explanation: "The verb 'aim' is followed by the infinitive form of the next verb ('to solve'), not the gerund."
            },
            {
                incorrect: "The report shows a 50% of increase in digital literacy.",
                correct: "The impact report shows a 50% increase in digital literacy.",
                explanation: "When a percentage is used as an adjective to describe a noun ('increase'), you do not need to use the preposition 'of'."
            }
        ]
    },
    vocabulary: [
        { item: "cyber-diplomacy", explanation: "The use of diplomatic tools and practices to address cyber-related issues.", example: "Cyber-diplomacy is essential for preventing international conflicts." },
        { item: "multistakeholder", explanation: "Involving multiple stakeholders, such as governments, private companies, and civil society.", example: "A multistakeholder approach is needed to solve this problem." },
        { item: "global coalition", explanation: "An alliance of multiple countries or organizations for a specific purpose.", example: "We have formed a global coalition to combat misinformation." },
        { item: "cross-border regulation", explanation: "Regulations that apply across national borders.", example: "Navigating cross-border regulation is a major challenge for global tech companies." },
        { item: "negotiation", explanation: "Discussion aimed at reaching an agreement.", example: "Negotiation is a key skill in international diplomacy." },
        { item: "UN (United Nations)", explanation: "An international organization to promote peace, security, and cooperation.", example: "The UN has a special envoy for technology." }
    ],
    scenario: "You are representing a global tech NGO at a UN roundtable. You need to write a pitch for a 'peace tech' project that requires forming a global coalition of stakeholders.",
    speaking: "Role-play: You are at an international hackathon. Your team has developed a tool to combat misinformation. Prepare and deliver a 2-minute pitch to the judges, focusing on the potential social impact and the need for a multistakeholder approach.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [
        { item: "social impact", explanation: "The effect on people and communities that happens as a result of an action or inaction.", example: "We focus on projects with a high potential for social impact." },
        { item: "peace tech", explanation: "Technology that is used to promote peace and prevent conflict.", example: "Our hackathon is focused on developing new peace tech solutions." }
    ],
    didYouKnow: "The United Nations has a 'Digital Cooperation' roadmap that outlines how the international community can work together to optimize the use of digital technologies and mitigate the risks. It focuses on issues like digital inclusion, human rights, and trust and security.",
    readingActivity: {
        title: "Reading: A Global Coalition Proposal",
        text: "**Project Proposal: The 'Veritas' Initiative**\n\n**Problem**: The spread of digital misinformation is a global threat that erodes trust and fuels conflict. No single organization can solve this alone.\n\n**Solution**: We propose the formation of a global coalition, 'Veritas', a multistakeholder partnership between tech companies, media organizations, and civil society. Our project aims to solve this problem by developing an open-source platform for fact-checking and media literacy.\n\n**Call to Action**: We advocate for a collaborative approach. We invite you to join this coalition and help us build a more informed and peaceful digital world. The impact report from our pilot program shows a 30% reduction in the spread of known false narratives.",
        comprehensionQuestions: [
            { question: "What is the problem the 'Veritas' initiative aims to solve?", answer: "The global spread of digital misinformation." },
            { question: "What is the proposed solution?", answer: "To form a multistakeholder global coalition and develop an open-source platform for fact-checking and media literacy." }
        ]
    }
};