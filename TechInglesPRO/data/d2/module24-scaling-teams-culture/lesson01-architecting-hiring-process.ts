import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Architecting a Hiring Process",
    grammar: {
        title: "Advanced Conditionals & Hypotheticals",
        explanation: "Use a mix of conditionals to discuss the design and potential outcomes of a hiring process.\n\n- **Mixed Conditionals**: To link past events to present results. 'If we **had designed** a better practical test, we **would have** fewer false positives now.'\n- **Hypothetical Futures**: Using 'were we to...' for a more formal tone. '**Were we to** add a cultural fit interview, it would need to be carefully structured to avoid bias.'",
        examples: [
            "If we **hadn't implemented** structured interviews, our process **would be** much more biased.",
            "**Were we to** remove the take-home assignment, we **would need to** add another technical round.",
            "If the candidate **had more experience** with distributed systems, they **would have passed** the system design interview."
        ],
        commonMistakes: [
            {
                incorrect: "If we wouldn't implement structured interviews, our process would be more biased.",
                correct: "If we hadn't implemented structured interviews, our process would be much more biased.",
                explanation: "This is a mixed conditional describing a hypothetical past action and its present result. The 'if' clause must use the Past Perfect ('hadn't implemented')."
            },
            {
                incorrect: "If we were remove the assignment, we would need another round.",
                correct: "Were we to remove the take-home assignment, we would need to add another technical round.",
                explanation: "For a formal future hypothetical, the correct inverted structure is 'Were [subject] to [verb]...'"
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "If we hadn't implemented structured interviews, our process ___ much more biased.",
            options: ["will be", "would have been", "would be"],
            answer: "would be"
        }
    },
    vocabulary: [
        { item: "interview loop", explanation: "The entire series of interviews a candidate goes through.", example: "Our interview loop consists of four stages." },
        { item: "hiring bar", explanation: "The standard of quality used when deciding whether to hire a candidate.", example: "We need to maintain a high hiring bar to ensure quality." },
        { item: "candidate experience", explanation: "The overall perception a job seeker has of a company's recruitment process.", example: "A positive candidate experience is important, even for those we don't hire." },
        { item: "unconscious bias", explanation: "Social stereotypes about certain groups of people that individuals form outside their own conscious awareness.", example: "Structured interviews help to reduce unconscious bias." },
        { item: "Could you repeat the third stage of the loop?", explanation: "Pide que aclaren parte de un proceso complejo.", example: "Could you repeat the third stage of the interview loop?" },
        { item: "Could you spell 'unconscious'?", explanation: "Pide que deletreen un término de RRHH/psicología.", example: "Could you spell 'unconscious'?" },
        { item: "What do you mean by 'hiring bar'?", explanation: "Pide una aclaración de un término de jerga de contratación.", example: "I'm not familiar with that term. What do you mean by 'hiring bar'?" }
    ],
    scenario: "You are a Staff Engineer tasked with redesigning the hiring process for senior developers. Propose a new interview loop and explain the rationale for each stage.",
    speaking: "To improve our hiring process, I propose a five-stage loop. If we were to add a dedicated system design round, we could better assess architectural skills. This would ensure we maintain our high hiring bar.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "weed out", explanation: "To remove or eliminate unwanted elements (e.g., unqualified candidates).", example: "The initial screening call is designed to weed out candidates who don't meet the basic criteria." },
        { item: "fast-track", explanation: "To accelerate the progress of a process.", example: "We should fast-track exceptional candidates through the process." }
    ],
    compoundWords: [
        { item: "hiring pipeline", explanation: "The flow of candidates through the recruitment process, from sourcing to hiring.", example: "We need to improve the diversity of our hiring pipeline." },
        { item: "job description", explanation: "A formal account of an employee's responsibilities.", example: "The job description needs to be updated to reflect the new requirements." }
    ],
    didYouKnow: "A common technique for answering behavioral interview questions ('Tell me about a time when...') is the STAR method: Situation (describe the context), Task (describe your responsibility), Action (explain the steps you took), and Result (share the outcome). This structured approach helps provide clear and compelling answers.",
    readingActivity: {
        title: "Reading: Hiring Process Document",
        text: "**Proposal: Revised Interview Loop for Senior Engineers**\n\n**Rationale**: Our current process is not consistently identifying strong architectural skills. If we **had had** this revised process last year, we **would have avoided** some costly hiring mistakes.\n\n**Proposed Loop**:\n1.  Recruiter Screen\n2.  Hiring Manager Screen\n3.  Technical Deep Dive (Coding)\n4.  System Design Interview (New Stage)\n5.  Behavioral & Values Interview\n\n**Justification for New Stage**: The system design interview is crucial. **Were we to** continue without it, we **would continue** to risk hiring engineers who are strong coders but weak architects. This new stage is designed to raise the hiring bar and reduce unconscious bias by focusing on a structured, objective assessment of architectural thinking.",
        comprehensionQuestions: [
            { question: "What is the main reason for proposing a new interview loop?", answer: "The current process is not consistently identifying strong architectural skills." },
            { question: "What is the new stage being added to the loop?", answer: "A System Design Interview." }
        ]
    }
};