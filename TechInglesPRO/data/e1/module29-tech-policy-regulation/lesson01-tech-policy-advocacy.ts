import { Lesson } from '@/types';

export const lesson01: Lesson = {
    title: "Tech Policy Advocacy",
    grammar: {
        title: "Advocacy & Formal Debate",
        explanation: "Use formal language to advocate for policy changes. This includes modals of obligation, persuasive structures, and objective, evidence-based language.",
        examples: [
            "We **must advocate for** regulations that protect user privacy.",
            "It is **imperative that** we establish a clear legal framework for AI.",
            "The data **unequivocally demonstrates** the need for this policy."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "It is ___ that we establish a clear legal framework for AI.",
            options: ["optional", "suggested", "imperative"],
            answer: "imperative"
        }
    },
    vocabulary: [
        { item: "advocacy", explanation: "Public support for or recommendation of a particular cause or policy.", example: "Our NGO is involved in advocacy for digital rights." },
        { item: "policy", explanation: "A course of action adopted by a government, party, business, or individual.", example: "We need a clear policy on data retention." },
        { item: "regulation", explanation: "A rule or directive made and maintained by an authority.", example: "The new regulation will impact the entire tech industry." },
        { item: "legislation", explanation: "Laws, considered collectively.", example: "We are lobbying for new legislation on data privacy." },
        { item: "stakeholder", explanation: "A person with an interest or concern in something, especially a business.", example: "We need to consult with all stakeholders, including civil society." }
    ],
    scenario: "You are an advocate for a tech policy NGO. Prepare a policy brief and a statement for a public hearing on the regulation of AI.",
    speaking: "Role-play: You are testifying before a government committee. 'Chairperson, members of the committee, thank you for this opportunity. I am here today to advocate for a human-centric approach to AI regulation. It is imperative that we prioritize safety and ethics over pure innovation.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "call for", explanation: "To publicly demand or ask for something.", example: "We are calling for a moratorium on facial recognition technology." }
    ],
    didYouKnow: "Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies. Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies. Technology ethics gained prominence with computing power. The Asilomar Conference on recombinant DNA (1975) set a precedent for ethical oversight in disruptive technologies. policy-making",
        { item: "public interest", explanation: "The welfare of the public.", example: "This regulation is in the public interest." }
    ]
};