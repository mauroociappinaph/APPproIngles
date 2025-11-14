import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "Writing Formal Reports & Proposals",
    grammar: {
        title: "Advanced Structures for Formal Writing",
        explanation: "To write professional reports and proposals, use advanced structures to add detail and sound more formal.\n\n- **Non-defining Relative Clauses**: Use 'which' (with a comma) to add extra, non-essential information. 'Our legacy system, **which was built in 2010**, needs to be replaced.'\n- **Participle Clauses**: To make sentences more concise. 'The new service is written in Rust, and it is very fast.' -> '**Written in Rust**, the new service is very fast.'\n- **Causative (have/get something done)**: To talk about arranging for someone to do something for you. 'We will **have the system audited** by an external firm.'\n- **Reporting Verbs**: Use varied verbs to report findings. 'The report **recommends**...', 'The analysis **suggests**...', 'The paper **proposes**...'",
        examples: [
            "The new feature, **which will be released in Q3**, is expected to increase engagement.",
            "**Having analyzed the data**, we recommend a change in strategy.",
            "We need to **get this documentation translated** into Spanish.",
            "The security audit **warned** about several critical vulnerabilities."
        ],
        commonMistakes: [
            {
                incorrect: "The new feature that will be released in Q3 is expected to increase engagement.",
                correct: "The new feature, which will be released in Q3, is expected to increase engagement.",
                explanation: "'That' is used for defining relative clauses (essential information). When adding extra, non-essential information, use 'which' and separate the clause with commas."
            },
            {
                incorrect: "We will make the system audited by an external firm.",
                correct: "We will have the system audited by an external firm.",
                explanation: "The causative structure 'have something done' is used to show that you are arranging for someone else to do a task for you. 'Make' is not used this way for services."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The new feature, ___ will be released in Q3, is expected to increase engagement.",
            options: ["that", "which", "it"],
            answer: "which"
        }
    },
    vocabulary: [
        { item: "proposal", explanation: "A formal plan or suggestion.", example: "I am writing a proposal for a new project." },
        { item: "recommendation", explanation: "A suggestion that something is the best course of action.", example: "The main recommendation is to migrate to a new database." },
        { item: "audit", explanation: "An official inspection of an organization's systems or accounts.", example: "We had a security audit conducted last month." },
        { item: "overhaul", explanation: "A thorough examination and repair or revision.", example: "The report recommends a complete overhaul of the legacy system." },
        { item: "executive summary", explanation: "A brief overview of a long report, for high-level stakeholders.", example: "The executive summary highlights the key findings and recommendations." }
    ],
    scenario: "You are a senior engineer who has just completed a technical analysis of a legacy system. Write the executive summary for your report, recommending a complete overhaul. Use at least one non-defining relative clause and one causative structure.",
    speaking: "Present the key findings from a technical report. 'Having analyzed the system's performance, our report recommends a complete migration. Our legacy platform, which is over a decade old, is no longer sustainable. We will have the migration plan reviewed by an external consultant.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "draw up", explanation: "To prepare something in writing, especially a formal document.", example: "We need to draw up a formal proposal." },
    ],
    compoundWords: [
        { item: "technical report", explanation: "A document describing the process, progress, or results of technical research.", example: "The technical report is over 50 pages long." },
    ],
    didYouKnow: "In formal writing, participle clauses ('Having analyzed the data,...') are a sophisticated way to combine sentences and show the relationship between ideas, making your writing more fluent and professional.",
    functionalChunks: {
        title: "Functional Chunks: Writing Reports & Emails",
        chunks: [
            { chunk: "Attached you’ll find the weekly summary. Please let me know if you have questions.", usage: "A standard, professional way to introduce an attached report in an email." }
        ]
    },
    readingActivity: {
        title: "Reading: A Formal Proposal",
        text: "## Proposal: Migration of the Legacy CRM System\n\n**Executive Summary**\nThis document proposes a complete overhaul of our legacy CRM system, **which is now over 15 years old and unsupported**.\n\n**Having analyzed the maintenance costs and security risks**, our team has concluded that a full migration is the only viable long-term solution. The current system, **which suffers from frequent outages**, is hindering our sales team's productivity.\n\nOur recommendation is to migrate to a modern, cloud-based platform. We will **have the migration plan audited** by an external security firm before we begin. The proposal suggests a phased rollout to minimize disruption.",
        comprehensionQuestions: [
            { question: "What is the extra, non-essential information given about the legacy CRM system?", answer: "That it is now over 15 years old and unsupported." },
            { question: "What did the team do before concluding that a migration is needed?", answer: "They analyzed the maintenance costs and security risks." }
        ]
    }
};