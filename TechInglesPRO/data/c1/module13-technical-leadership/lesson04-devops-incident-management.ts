import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "DevOps Culture & Incident Management",
    grammar: {
        title: "Incident Analysis, Retrospectives & Perfect Modals",
        explanation: "Use past tenses (Simple Past, Past Perfect) to describe incident timelines. Use cause-and-effect language ('This led to...') for root cause analysis. Use modals ('should', 'could') for improvements. Use Perfect Modals for deduction about the past.\n\n- **Deduction**: 'The attacker **must have used** stolen credentials.' (High certainty)\n- **Possibility**: 'The error **could have been** caused by the memory leak.' (Lower certainty)",
        examples: [
            "A spike in latency **led to** a cascading failure across the system.",
            "We **should have had** better monitoring for this service.",
            "The logs are missing. The attacker **must have deleted** them.",
            "The alert didn't fire. The configuration **might have been** incorrect."
        ],
        commonMistakes: [
            {
                incorrect: "The attacker must deleted the logs.",
                correct: "The attacker must have deleted the logs.",
                explanation: "To make a deduction or express certainty about a past event, use the structure 'must have' + past participle."
            },
            {
                incorrect: "The configuration might been incorrect.",
                correct: "The configuration might have been incorrect.",
                explanation: "To express a possibility in the past, use 'might have' + past participle."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The logs are missing. The attacker ___ deleted them.",
            options: ["could have", "should have", "must have"],
            answer: "must have"
        }
    },
    vocabulary: [
        { item: "DevOps", explanation: "(Recycled) A set of practices that combines software development (Dev) and IT operations (Ops).", example: "A key principle of DevOps is a culture of shared responsibility." },
        { item: "post-mortem", explanation: "A process to analyze an incident after it has occurred to understand the cause and prevent it from happening again.", example: "We are holding a post-mortem for the outage tomorrow." },
        { item: "scalability", explanation: "(Recycled) The capacity of a system to handle a growing amount of work.", example: "The incident revealed a bottleneck in our scalability." },
        { item: "impact", explanation: "A marked effect or influence.", example: "The business impact of the downtime was significant." },
        { item: "incident", explanation: "(Recycled) An unplanned interruption to an IT service or reduction in the quality of a service.", example: "We have a P1 incident in production." },
        { item: "improvement", explanation: "(Recycled) The act of making something better.", example: "The main goal of a post-mortem is continuous improvement." },
        { item: "root cause analysis", explanation: "A method of problem solving used for identifying the root causes of faults or problems.", example: "The root cause analysis pointed to a recent configuration change." },
    ],
    scenario: "A critical incident caused 30 minutes of downtime. As the tech lead, you must lead a blameless 'post-mortem' meeting with your international team. Your goal is to analyze the incident's timeline, identify the root cause, and agree on actionable improvements.",
    speaking: "In our post-mortem, we identified that the root cause was a configuration error that was not caught by our tests. The impact was 30 minutes of downtime for our European users. One key improvement we will implement is adding automated validation to the deployment pipeline to prevent this from happening again.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "drill down into", explanation: "(Recycled) To investigate something in depth.", example: "Let's drill down into the logs to find the exact timeline." },
        { item: "look back on", explanation: "(Recycled) To think about a past event.", example: "Looking back on the incident, we can see the warning signs." }
    ],
    compoundWords: [
        { item: "blameless culture", explanation: "A work environment where the focus is on identifying and fixing systemic problems, not on blaming individuals.", example: "Blameless post-mortems are a core part of our DevOps culture." },
        { item: "action item", explanation: "(Recycled) A discrete task that must be accomplished, usually arising from a meeting.", example: "Let's assign owners to each action item from the retrospective." }
    ],
    didYouKnow: "A 'blameless post-mortem' culture was pioneered by companies like Etsy and Google. The core idea is that human error is a symptom of a systemic problem, not the root cause. Instead of asking 'Who made a mistake?', you ask 'Why was it possible for this mistake to be made?'",
    functionalChunks: {
        title: "Functional Chunks: Leading a Post-Mortem",
        chunks: [
            { chunk: "The purpose of this meeting is not to assign blame, but to learn.", usage: "To set the tone for a blameless retrospective." },
            { chunk: "Let's establish a clear timeline of events.", usage: "To start the analysis phase of the meeting." },
            { chunk: "What was the business impact of this incident?", usage: "To ensure the team understands the consequences." },
            { chunk: "What can we do to prevent this from happening again?", usage: "To shift the conversation towards actionable improvements." },
            { chunk: "Let's define some clear action items with owners.", usage: "To ensure that the improvements will be implemented." }
        ]
    },
    readingActivity: {
        title: "Reading: Post-Mortem Summary",
        text: "The outage began at 14:00 UTC. The root cause analysis showed a memory leak in the new microservice. Looking back, the initial alert from the monitoring system was not specific enough. The on-call engineer investigated the database, but the error **must have been** in the application layer all along.\n\nWe **should have had** better monitoring for memory usage. The issue **could have been** detected earlier if our alert thresholds were more sensitive. As an action item, we will improve our monitoring and alerting.",
        comprehensionQuestions: [
            { question: "What does the author believe about the location of the error, based on deduction?", answer: "That it must have been in the application layer." },
            { question: "What is one thing the team 'should have had'?", answer: "Better monitoring for memory usage." }
        ]
    }
};