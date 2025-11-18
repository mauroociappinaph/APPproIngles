import { Lesson } from '@/types';

export const lesson05: Lesson = {
    title: "Executive Communication: Boardroom & C-Suite Language",
    grammar: {
        title: "Concise & Impactful Language",
        explanation: "Communication with executives (the C-Suite) or a board of directors must be extremely concise and focused on the 'bottom line'. The language is formal, data-driven, and confident. Use strong verbs and frame everything in terms of business impact.",
        examples: [
            "This initiative presents a significant **opportunity** for market expansion.",
            "Our primary **vulnerability** is in our legacy infrastructure; my **recommendation** is to prioritize its modernization.",
            "The **bottom line is**, this investment has a projected ROI of 3x within two years."
        ],
        commonMistakes: [
            {
                incorrect: "This initiative has a significant opportunity.",
                correct: "This initiative presents a significant opportunity.",
                explanation: "Using a stronger, more active verb like 'presents' or 'offers' is more impactful in executive communication than the simple verb 'has'."
            },
            {
                incorrect: "The bottom line, this investment has a projected ROI...",
                correct: "The bottom line is, this investment has a projected ROI...",
                explanation: "The idiom is 'The bottom line is...'. Omitting the verb 'is' makes the sentence grammatically incomplete."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The bottom line ___, this investment has a projected ROI of 3x within two years.",
            options: ["is", "presents", "means"],
            answer: "is"
        }
    },
    vocabulary: [
        { item: "leverage", explanation: "The power to influence; to use something to maximum advantage.", example: "We can leverage our existing user base to launch the new product." },
        { item: "risk appetite", explanation: "The level of risk an organization is prepared to accept in pursuit of its objectives.", example: "Our company has a low risk appetite for security-related issues." },
        { item: "threat intelligence", explanation: "Information used by an organization to understand the cyber threats that have, will, or are currently targeting the organization.", example: "Our threat intelligence report indicates a rise in phishing attacks." },
        { item: "zero-trust architecture", explanation: "A security model that requires strict identity verification for every person and device trying to access resources on a private network, regardless of whether they are sitting within or outside of the network perimeter.", example: "A move to a zero-trust architecture is essential for our long-term security." },
        { item: "future-proofing", explanation: "The process of anticipating the future and developing methods of minimizing the effects of shocks and stresses of future events.", example: "This architectural change is about future-proofing our platform." },
        { item: "pivot strategy", explanation: "(Recycled) A fundamental change in a company's strategy, often in response to market feedback.", example: "After the initial launch, we had to pivot our strategy to focus on the enterprise market." },
    ],
    scenario: "You are a senior tech leader. Prepare a one-page 'pre-read' document for a board meeting. The topic is a proposal for a major investment in a new cybersecurity initiative based on a 'zero-trust' model.",
    speaking: "Practice a 30-second update for your CTO. Use at least two new terms from this lesson. 'Quick heads-up: our latest threat intelligence report is concerning. I believe we need to lower our risk appetite and accelerate the move to a zero-trust architecture.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    didYouKnow: "English became the world's lingua franca after World War II, but the foundations were laid during the British Empire's global reach and American technological dominance. English became the world's lingua franca after World War II, but the foundations were laid during the British Empire's global reach and American technological dominance. English became the world's lingua franca after World War II, but the foundations were laid during the British Empire's global reach and American technological dominance. Functional Chunks: High-Level Idioms Let's circle back on that.",
            { chunk: "Just giving you a heads-up.", usage: "To give someone an advance warning." },
            { chunk: "Let's table this discussion.", usage: "To postpone a discussion (common in American English)." },
            { chunk: "This is what will move the needle.", usage: "(Recycled) To say this will have the biggest impact." },
        ]
    },
    readingActivity: {
        title: "Reading: C-Suite Briefing Memo",
        text: "TO: Chief Technology Officer\nFROM: Head of Infrastructure\nSUBJECT: Heads-up: Urgent need to accelerate Zero-Trust initiative.\n\n**The Bottom Line Up Front (BLUF)**: Our latest threat intelligence report indicates a 40% increase in sophisticated attacks targeting our legacy systems. Our current risk appetite is misaligned with this new threat level. We need to leverage this data to get board approval for accelerating our zero-trust architecture deployment.\n\n**Recommendation**: I recommend we present this as an urgent future-proofing investment at the next board meeting. Let's circle back this afternoon to align on the presentation strategy.",
        comprehensionQuestions: [
            { question: "What does BLUF stand for?", answer: "Bottom Line Up Front." },
            { question: "What is the primary recommendation of the memo?", answer: "To present the acceleration of the zero-trust initiative as an urgent investment to the board." }
        ]
    }
};