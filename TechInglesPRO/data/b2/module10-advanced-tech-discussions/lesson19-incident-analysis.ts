import { Lesson } from '../../../types';

export const lesson19: Lesson = {
    title: "Incident Analysis & Counterfactuals",
    grammar: {
        title: "Past Narratives & Hypotheticals",
        explanation: "To analyze past incidents (post-mortems), combine past tenses to build a timeline and use hypotheticals to explore what could have been different.\n\n- **Past Perfect / Continuous**: To describe events that happened before the main incident. 'The system **had been running** normally before the bad code **was deployed**.'\n- **Conditional Type 3**: For unreal past situations. 'If we **had had** better tests, we **would have caught** the bug.'\n- **Mixed Conditional**: For past unreal situations with a present result. 'If we **had fixed** that tech debt, we **wouldn't be** in this situation now.'\n- **Past Modals**: For deduction and advice. 'The error **must have been** in the cache.' / 'We **should have** rolled back sooner.'\n- **Wish / If only**: For regrets. 'I **wish** we had more logging.' / '**If only** we had seen the warning signs.'",
        examples: [
            "The engineer **had finished** his work when the alert **was triggered**.",
            "If the on-call person **had been notified** sooner, the downtime **would have been** shorter.",
            "The logs were empty. The attacker **must have deleted** them.",
            "We **should have had** a better contingency plan.",
            "I **wish** we **had invested** more in observability."
        ],
        commonMistakes: [
            {
                incorrect: "If we would have better tests, we would have caught the bug.",
                correct: "If we had had better tests, we would have caught the bug.",
                explanation: "In the 'if' clause of a third conditional, use the Past Perfect ('had had'), not 'would have'."
            },
            {
                incorrect: "We should have roll back sooner.",
                correct: "We should have rolled back sooner.",
                explanation: "After a perfect modal ('should have', 'could have', 'must have'), always use the past participle of the verb ('rolled back')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "If the on-call person had been notified sooner, the downtime ___ shorter.",
            options: ["would be", "would have been", "was"],
            answer: "would have been"
        }
    },
    vocabulary: [
        { item: "post-mortem", explanation: "A meeting to analyze an incident after it has occurred to prevent it from happening again.", example: "We have a blameless post-mortem for the outage tomorrow." },
        { item: "root cause", explanation: "The fundamental reason for the occurrence of a problem.", example: "The root cause was a misconfiguration in the database." },
        { item: "counterfactual", explanation: "Relating to or expressing what has not happened or is not the case.", example: "A counterfactual analysis helps us understand what we could have done differently." },
        { item: "troubleshooting", explanation: "The process of analyzing and solving a problem.", example: "The first step in troubleshooting is to gather information." },
        { item: "outage", explanation: "A period when a service is unavailable.", example: "The outage lasted for 45 minutes." },
        { item: "vulnerability", explanation: "A weakness which can be exploited by a threat actor.", example: "The attacker exploited a known vulnerability." }
    ],
    scenario: "You are leading a blameless post-mortem after a critical security incident. Your goal is to analyze the timeline of events, deduce the root cause, and discuss what the team could have done differently.",
    speaking: "Role-play: Your team's latest deployment caused a major outage. Explain what happened and what you regret. 'If only we had run the full test suite. If we had done that, we would have found the bug before it reached production. I wish we had been more careful.'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "look back on", explanation: "To think about something that happened in the past.", example: "Looking back on the incident, we can see the warning signs." },
        { item: "drill down into", explanation: "To examine something in greater detail.", example: "Let's drill down into the logs from that time." }
    ],
    compoundWords: [
        { item: "blameless culture", explanation: "A work environment where the focus is on fixing systemic problems, not on blaming individuals.", example: "A blameless culture is essential for effective post-mortems." },
        { item: "action item", explanation: "A discrete task that must be accomplished, usually arising from a meeting.", example: "Let's create an action item to improve our monitoring." }
    ],
    didYouKnow: "The concept of 'counterfactual thinking' is a key part of human learning and regret. It's the mental process of imagining 'what if' scenarios. In engineering, a blameless post-mortem formalizes this process to improve systems, not just feel bad about mistakes.",
    functionalChunks: {
        title: "Functional Chunks: Narrating & Analyzing Incidents",
        chunks: [
            { chunk: "I believe the issue is related to database latency rather than front-end errors.", usage: "To defend a hypothesis about a problem's root cause." },
            { chunk: "Yesterday, the API was down for two hours due to a DNS misconfiguration.", usage: "To narrate a complex past event with a clear cause." }
        ]
    },
    readingActivity: {
        title: "Reading: A Post-Mortem Report",
        text: "**Incident Summary**: On Tuesday at 14:00 UTC, the main API went down, causing a 45-minute outage.\n\n**Timeline**: At 13:55, a new configuration **had been deployed**. The monitoring system sent an alert at 14:05, but the on-call engineer was in a meeting.\n\n**Root Cause Analysis**: The root cause was a timeout value that was set too low in the new configuration.\n\n**Counterfactuals**: If we **had had** a better alerting system, the on-call engineer **would have been notified** immediately. We **should have had** automated validation for configuration changes. The error **must have been** obvious if someone had checked the logs sooner.",
        comprehensionQuestions: [
            { question: "What was the root cause of the outage?", answer: "A timeout value in a new configuration was set too low." },
            { question: "What is one thing the team believes they 'should have had'?", answer: "A better alerting system or automated validation for configuration changes." }
        ]
    }
};