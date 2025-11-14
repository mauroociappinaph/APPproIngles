import { Lesson } from '../../../../types';

export const lesson02: Lesson = {
    title: "Mediating High-Stakes Conflicts",
    grammar: {
        title: "Advanced Diplomatic Language",
        explanation: "When mediating conflicts between senior-level peers, use neutral, objective, and de-escalating language. The goal is to facilitate understanding, not to declare a winner.\n\n- **Acknowledge and Validate**: 'I understand your concern about [X]...'; 'That's a valid point from a [Y] perspective.'\n- **Reframe and Synthesize**: 'So, if I'm hearing correctly, Team A is prioritizing [X], while Team B is concerned about [Y]. Is that an accurate summary?'\n- **Focus on Shared Goals**: 'I know we all want what's best for the project. Let's focus on our shared goal of [Z].'\n- **Depersonalize the Conflict**: 'Let's separate the technical debate from the people involved.'",
        examples: [
            "**I can see the rationale behind both proposals.** Let's try to find the common ground.",
            "**It sounds like we're optimizing for two different things**: speed of delivery versus long-term maintainability. Both are valid. Let's weigh the trade-offs.",
            "Instead of 'your approach' and 'my approach', let's talk about **'Option A' and 'Option B'**."
        ],
        commonMistakes: [
            {
                incorrect: "Your point is valid, but my point is more important.",
                correct: "That's a valid point from a product perspective. From an engineering perspective, we also need to consider...",
                explanation: "Avoid making the conflict personal or a competition. Acknowledge the other person's perspective as valid within their context before introducing a different context."
            },
            {
                incorrect: "You need to stop arguing and find common ground.",
                correct: "I can see the rationale behind both proposals. Let's try to find the common ground.",
                explanation: "Avoid giving direct commands, which can escalate tension. Instead, use inclusive language ('Let's try...') and show that you value both positions."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Instead of 'your approach' and 'my approach', let's talk about '___ A' and '___ B'.",
            options: ["Team/Team", "Person/Person", "Option/Option"],
            answer: "Option/Option"
        }
    },
    vocabulary: [
        { item: "mediation", explanation: "Intervention in a dispute in order to resolve it.", example: "As the tech lead, my role is sometimes one of mediation." },
        { item: "de-escalation", explanation: "The reduction of the intensity of a conflict.", example: "My first priority was de-escalation of the argument." },
        { item: "common ground", explanation: "(Recycled) A basis of mutual interest or agreement.", example: "Let's find the common ground between these two architectural proposals." },
        { item: "stalemate", explanation: "A situation in which no progress can be made.", example: "We've reached a stalemate in the debate." },
        { item: "conflict resolution", explanation: "(Recycled) The methods and processes involved in facilitating the peaceful ending of conflict and retribution.", example: "Effective conflict resolution is a key leadership skill." },
        { item: "Could you repeat Team A's main concern?", explanation: "Pide que repitan el punto de vista de una de las partes en un conflicto.", example: "I want to make sure I understand both sides. Could you repeat Team A's main concern?" },
        { item: "Could you spell 'stalemate'?", explanation: "Pide que deletreen un término de negociación.", example: "Could you spell 'stalemate'?" },
        { item: "What do you mean by 'depersonalize the conflict'?", explanation: "Pide una aclaración de una estrategia de mediación.", example: "That's an interesting strategy. What do you mean by 'depersonalize the conflict'?" }
    ],
    scenario: "Two of your most senior engineers are in a heated public debate on Slack about a fundamental architectural decision. Your role is to intervene, de-escalate the situation, and move the conversation to a productive, private forum.",
    speaking: "I see both of you have strong, valid points. This is a crucial decision, and I appreciate the passion. Let's take this offline and schedule a dedicated meeting to weigh the pros and cons of each approach. Our shared goal is to build the best possible system.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "step in", explanation: "To become involved in a difficult situation to help.", example: "The argument was getting unproductive, so I had to step in." },
        { item: "iron out", explanation: "To resolve small problems or details.", example: "We need to iron out the details of the API contract." }
    ],
    compoundWords: [
        { item: "principled negotiation", explanation: "A negotiation strategy that focuses on identifying underlying interests and finding mutual gains.", example: "We should use principled negotiation to resolve this." },
        { item: "no-blame culture", explanation: "A work environment where the focus is on fixing problems, not assigning blame.", example: "A no-blame culture is essential for psychological safety." }
    ],
    didYouKnow: "The foundation of a 'no-blame culture' is 'psychological safety'—a shared belief that the team is safe for interpersonal risk-taking. It means people feel safe to speak up, disagree, and make mistakes without fear of punishment or humiliation. This is crucial for effective technical debates.",
    readingActivity: {
        title: "Reading: A Mediation Dialogue",
        text: "Manager: 'Okay, I've asked you both here because the debate on Slack was becoming unproductive. I had to step in. I can see the rationale behind both proposals. Let's try to find some common ground.'\n\nEngineer A: 'My approach is the only one that can meet the performance requirements.'\n\nEngineer B: 'But it's impossible to maintain! We'll be creating huge technical debt.'\n\nManager: 'It sounds like we're optimizing for two different things. Both are valid. Let's depersonalize this. Let's call them 'Option A' and 'Option B'. Our shared goal is to build a system that is both fast and maintainable. How can we get the benefits of Option A's performance while incorporating the maintainability of Option B?'",
        comprehensionQuestions: [
            { question: "Why did the manager call the meeting?", answer: "Because a debate on Slack was becoming unproductive." },
            { question: "How does the manager reframe the conflict to be more productive?", answer: "By identifying that they are optimizing for two different valid goals, depersonalizing the approaches as 'Option A' and 'Option B', and focusing on finding a solution that combines the benefits of both." }
        ]
    }
};