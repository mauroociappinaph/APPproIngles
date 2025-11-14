import { Lesson } from '../../../types';

export const lesson21: Lesson = {
    title: "Counterfactuals: Conditional Type 3",
    grammar: {
        title: "Conditional Type 3 (Past Unreal)",
        explanation: "Use Conditional Type 3 to talk about unreal or hypothetical situations in the past. It's perfect for post-mortems, retrospectives, and analyzing what could have been done differently. The structure is: **If + Past Perfect, ... would have + Past Participle**.",
        examples: [
            "If we **had automated** the deployment, we **would not have had** this outage.",
            "The bug **would have been caught** if we **had written** better tests.",
            "If I **had known** about the memory leak, I **would have fixed** it before the release."
        ],
        commonMistakes: [
            {
                incorrect: "If we would have automated the deployment, we would not have had this outage.",
                correct: "If we had automated the deployment, we would not have had this outage.",
                explanation: "In the 'if' clause of a third conditional, always use the Past Perfect ('had automated'), not 'would have'."
            },
            {
                incorrect: "The bug would have been catch if we had written better tests.",
                correct: "The bug would have been caught if we had written better tests.",
                explanation: "The structure is 'would have' + the Past Participle of the verb. The past participle of 'catch' is 'caught'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The bug would have been caught if we ___ better tests.",
            options: ["wrote", "had written", "would have written"],
            answer: "had written"
        }
    },
    vocabulary: [
        { item: "hindsight", explanation: "Understanding of a situation or event only after it has happened or developed.", example: "In hindsight, we should have allocated more resources to testing." },
        { item: "retrospective", explanation: "(Recycled) A meeting to look back on past events to identify improvements.", example: "The main topic of the retrospective was the failed deployment." },
        { item: "post-mortem", explanation: "(Recycled) An analysis of an incident after it has occurred.", example: "The post-mortem revealed several systemic issues." },
        { item: "outage", explanation: "(Recycled) A period when a service is unavailable.", example: "If we had deployed the patch sooner, we would have prevented the outage." },
        { item: "vulnerability", explanation: "(Recycled) A weakness that can be exploited.", example: "The system would not have been compromised if we had patched that vulnerability." },
    ],
    scenario: "You are in a post-mortem meeting for a recent production outage. Explain what could have been done differently using Conditional Type 3.",
    speaking: "Role-play a retrospective. A teammate says 'The deployment failed.' Respond with a Conditional Type 3 sentence to suggest a counterfactual. e.g., 'If we had run the tests in the staging environment first, we would have caught the error.'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "look back on", explanation: "(Recycled) To think about something that happened in the past.", example: "Looking back on the incident, if we had had better monitoring, we would have detected it earlier." },
    ],
    compoundWords: [
        { item: "blameless culture", explanation: "(Recycled) A work environment focused on fixing systemic problems, not blaming individuals.", example: "In a blameless culture, we can ask 'what would we have done differently?' without fear." }
    ],
    didYouKnow: "Conditional Type 3 is the language of 'hindsight is 20/20'. It's a powerful tool in blameless post-mortems because it allows the team to explore alternative pasts to find systemic improvements, rather than blaming individuals for past decisions made with incomplete information.",
    functionalChunks: {
        title: "Functional Chunks: Discussing Past Alternatives",
        chunks: [
            { chunk: "If we had [done X], we would have [avoided Y].", usage: "To directly state a past alternative and its positive outcome." },
            { chunk: "This wouldn't have happened if...", usage: "To introduce a counterfactual cause for a negative event." },
            { chunk: "Looking back, if we had known about [X]...", usage: "To frame a hypothetical based on information that was not available at the time." },
            { chunk: "What would have happened if we had [done Z] instead?", usage: "To ask the team to consider an alternative past action." }
        ]
    },
    readingActivity: {
        title: "Reading: A Retrospective Discussion",
        text: "Team Lead: 'Okay team, let's look back on the last sprint. The deployment failed, and we had a three-hour outage.'\n\nDev A: 'I know. If I **had tested** the change on the staging server, I **would have found** the bug. I wish I had been more careful.'\n\nTeam Lead: 'This isn't about blame. It's about the process. The bug **would have been caught** if we **had had** an automated integration test for that module.'\n\nDev B: 'That's true. If we **had invested** in better testing infrastructure last quarter, this **would not have happened**.'",
        comprehensionQuestions: [
            { question: "What does Dev A wish they had done differently?", answer: "They wish they had tested the change on the staging server." },
            { question: "According to the Team Lead, how could the bug have been caught automatically?", answer: "If the team had had an automated integration test for that module." }
        ]
    }
};