import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "Cybersecurity & Incident Response",
    grammar: {
        title: "Reporting Incidents & Describing Threats",
        explanation: "When reporting cybersecurity incidents, use clear, precise, and objective language. The passive voice is often used in formal reports to focus on the event, not the actor. Modals of deduction are used to hypothesize about the attack vector.\n\n- **Reporting**: 'The system **was breached** at 04:00 UTC.'\n- **Describing Threats**: 'Phishing is a threat where attackers **impersonate** a trusted entity.'\n- **Hypothesizing**: 'The attacker **must have gained** access via a phishing email.'",
        examples: [
            "A critical **vulnerability was discovered** in the authentication service.",
            "The protocol **requires** that all sensitive data **be encrypted**.",
            "This **could be** a zero-day attack."
        ],
        commonMistakes: [
            {
                incorrect: "The protocol requires that all data is encrypted.",
                correct: "The protocol requires that all sensitive data be encrypted.",
                explanation: "In formal, legal, or procedural language, the subjunctive mood ('be' instead of 'is') is often used in 'that' clauses after verbs of requirement or recommendation."
            },
            {
                incorrect: "This can be a zero-day attack.",
                correct: "This could be a zero-day attack.",
                explanation: "When hypothesizing or talking about a possibility (not a certainty), 'could' or 'might' are more appropriate than 'can'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "A critical vulnerability ___ in the authentication service.",
            options: ["discovered", "was discovering", "was discovered"],
            answer: "was discovered"
        }
    },
    vocabulary: [
        { item: "security", explanation: "The state of being free from danger or threat.", example: "We need to improve our network security." },
        { item: "cyberattack", explanation: "An attempt by hackers to damage or destroy a computer network or system.", example: "The company suffered a major cyberattack last year." },
        { item: "threat", explanation: "A potential danger to a system.", example: "Outdated software is a significant security threat." },
        { item: "breach", explanation: "An incident where data is accessed or disclosed without authorization.", example: "The data breach exposed the personal information of thousands of users." },
        { item: "protocol", explanation: "A set of rules governing the exchange or transmission of data.", example: "We have a strict protocol for incident response." },
        { item: "phishing", explanation: "A cyberattack that uses disguised email as a weapon to trick the email recipient into believing that the message is something they want or need.", example: "The breach was caused by a successful phishing attack on an employee." },
        { item: "war room", explanation: "A room where people meet to deal with a difficult situation or problem.", example: "The incident response team has assembled in the war room." },
        { item: "shadow IT", explanation: "Hardware or software within an enterprise that is not supported by the organization's central IT department. It's a major security risk.", example: "The use of unapproved cloud services is a form of shadow IT." },
    ],
    scenario: "You are part of a cybersecurity incident response team. A critical threat has been detected. Participate in a response panel to analyze the threat and decide on the next steps based on the incident response protocol.",
    speaking: "Role-play: You are presenting an incident report to an international board. 'At 02:00 UTC, a data breach was detected on our main server. The threat appears to be a sophisticated phishing campaign. Our incident response protocol was immediately activated.'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "shut down", explanation: "To stop a system or service from operating, often as an emergency response.", example: "We had to shut down the affected servers to contain the breach." },
        { item: "patch up", explanation: "To fix a vulnerability, often quickly.", example: "We need to patch up this security hole immediately." }
    ],
    compoundWords: [
        { item: "threat assessment", explanation: "The process of identifying, analyzing, and evaluating potential security threats.", example: "The security team is conducting a threat assessment." },
        { item: "incident report", explanation: "A formal document that details a security incident, its impact, and the response.", example: "Please fill out the incident report with all the details." }
    ],
    didYouKnow: "Many cybersecurity teams conduct 'threat simulation' or 'red team vs. blue team' exercises. The 'red team' (attackers) tries to find and exploit vulnerabilities, while the 'blue team' (defenders) tries to detect and stop them. It's a way to practice incident response in a controlled environment.",
    functionalChunks: {
        title: "Functional Chunks: Responding to a Cyber Incident",
        chunks: [
            { chunk: "We have a confirmed security breach.", usage: "To formally declare an incident." },
            { chunk: "The initial vector appears to be...", usage: "To state the suspected cause of the attack." },
            { chunk: "Our top priority is to contain the threat.", usage: "To state the immediate objective of the response team." },
            { chunk: "According to our protocol, the next step is to...", usage: "To refer to the established response plan." },
            { chunk: "We need to escalate this to the [Legal/Executive] team.", usage: "To involve other departments in a serious incident." }
        ]
    },
    readingActivity: {
        title: "Reading: An Incident Report",
        text: "INCIDENT REPORT #IR-2024-08-15\n\n**Time of Detection**: 14:30 UTC\n\n**Summary**: A critical data breach **was detected** on the primary customer database. Unauthorized access **was gained** via a compromised administrator account.\n\n**Analysis**: The initial threat vector **is believed to be** a sophisticated phishing attack. The attacker **must have obtained** the administrator's credentials through this method. The protocol requires that all admin accounts use multi-factor authentication; however, this policy **had not been** fully implemented on this legacy system.\n\n**Response**: The affected server **was immediately shut down** to contain the breach. A patch to enforce MFA **is being deployed**. A full threat assessment is underway.",
        comprehensionQuestions: [
            { question: "What is the suspected initial cause of the attack?", answer: "A sophisticated phishing attack." },
            { question: "What policy had not been fully implemented, which contributed to the breach?", answer: "The policy requiring multi-factor authentication for all admin accounts." }
        ]
    }
};