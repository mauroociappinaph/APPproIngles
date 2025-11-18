import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Digital Forensics & Investigation",
    grammar: {
        title: "Reporting Findings & Deduction",
        explanation: "In digital forensics, language must be precise and objective. Use the passive voice for formal reports, the past perfect to establish a sequence of events, and modals of deduction to form hypotheses.\n\n- **Passive Voice**: 'The data **was accessed** illegally.' (Focus on the action, not the actor).\n- **Past Perfect**: 'The attacker **had already gained** access before the alarm was triggered.' (Shows one past action happened before another).\n- **Modals of Deduction**: 'The attacker **must have used** stolen credentials.' (High certainty). 'The data leak **could have been** worse.' (Possibility).",
        examples: [
            "The logs **were deleted** to cover their tracks.",
            "It **is suspected that** a phishing email was the initial attack vector.",
            "Based on the timestamp, the attacker **had gained access** hours before the breach **was discovered**.",
            "The sophistication of the attack suggests it **must have been** a state-sponsored group."
        ],
        commonMistakes: [
            {
                incorrect: "The attacker had gained access before the breach is discovered.",
                correct: "The attacker had gained access hours before the breach was discovered.",
                explanation: "To maintain a consistent past narrative, both verbs should be in a past tense. Use Past Perfect ('had gained') for the earlier action and Past Simple Passive ('was discovered') for the later one."
            },
            {
                incorrect: "The attack must be a state-sponsored group.",
                correct: "The attack must have been a state-sponsored group.",
                explanation: "To make a logical deduction about a past event, use the structure 'must have' + past participle."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Based on the timestamp, the attacker had gained access hours before the breach ___ discovered.",
            options: ["is", "was", "had been"],
            answer: "was"
        }
    },
    vocabulary: [
        { item: "forensic analysis", explanation: "The use of scientific methods to investigate a crime or examine evidence.", example: "Forensic analysis of the hard drive revealed deleted files." },
        { item: "digital footprint", explanation: "The trail of data you leave behind when you use the internet.", example: "The suspect left a significant digital footprint across multiple platforms." },
        { item: "anomaly detection", explanation: "Identifying unusual patterns that do not conform to expected behavior.", example: "Our system uses AI for real-time anomaly detection in network traffic." },
        { item: "criminal profiling", explanation: "Constructing a profile of a perpetrator based on psychological and behavioral evidence.", example: "Digital evidence is now a key part of criminal profiling." },
        { item: "determination", explanation: "(Formal) The process of establishing something exactly by calculation or research; a conclusion.", example: "The team's final determination was that the breach was caused by a phishing attack.", pronunciation: "/dɪˌtɜːrmɪˈneɪʃən/" },
        { item: "biometric scanner", explanation: "A device that uses unique human characteristics (like fingerprints or iris patterns) for identification.", example: "Access to the server room is protected by a biometric scanner." },
        { item: "trace evidence", explanation: "Tiny fragments of digital or physical evidence left behind, like log entries, file fragments, or metadata.", example: "We found trace evidence of the malware in the system registry." },
        { item: "pattern recognition", explanation: "The automated recognition of patterns and regularities in data, often using machine learning.", example: "The AI uses pattern recognition to identify the hacker's methods." },
        { item: "Could you repeat the timestamp of the breach?", explanation: "Pide que repitan un dato crucial en una investigación.", example: "Could you repeat the timestamp of the breach? I need to record it precisely." },
        { item: "Could you spell 'biometric'?", explanation: "Pide que deletreen un término técnico de seguridad.", example: "Could you spell 'biometric'?" },
        { item: "What does 'chain of custody' mean for digital evidence?", explanation: "Pide una aclaración de un concepto legal/forense.", example: "What does 'chain of custody' mean for digital evidence?" }
    ],
    scenario: "You are a digital forensics expert presenting your findings in a corporate espionage case. Explain how you traced the data breach back to its source.",
    speaking: "Our forensic analysis shows the breach originated from a compromised account. The attacker must have used social engineering to get the password. Their digital footprint led us to a server in a foreign country, but they used several techniques to cover their tracks.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "cover up", explanation: "To hide a mistake or crime.", example: "The attacker tried to cover up their tracks by deleting the log files." },
        { item: "track down", explanation: "To find someone or something after a long and difficult search.", example: "It took us weeks to track down the origin of the attack." }
    ],
    compoundWords: [
        { item: "data breach", explanation: "An incident where information is stolen or taken from a system without authorization.", example: "The company reported a massive data breach affecting millions of users." },
        { item: "chain of custody", explanation: "The chronological documentation showing the seizure, custody, control, transfer, and analysis of evidence.", example: "We must maintain a strict chain of custody for all digital evidence to ensure it's admissible in court." }
    ],
    didYouKnow: "A core principle of forensics is 'Locard's exchange principle,' which states that every contact leaves a trace. In digital forensics, this is even more true. Every action a hacker takes—every login, every file access, every command—leaves a 'digital trace' in log files, memory, or network traffic.",
    readingActivity: {
        title: "Reading: Digital Forensics Report Summary",
        text: "**Case ID**: 734-B\n\n**Summary of Findings**:\nForensic analysis of the compromised server was conducted. It was determined that a data breach **occurred** at approximately 02:15 UTC. The server logs from that period **were deleted**. However, trace evidence **was recovered** from a memory dump.\n\nThis evidence shows that the attacker **had already gained** administrative access before they **deleted** the logs. The initial attack vector **is suspected to be** a phishing email. The attacker **must have used** stolen credentials to log in. The sophistication of the tools used suggests a well-organized group.",
        comprehensionQuestions: [
            { question: "What happened to the server logs?", answer: "They were deleted." },
            { question: "What does the report say the attacker 'must have used' to log in?", answer: "Stolen credentials." }
        ]
    }
};