import { Lesson } from '../../../../types';

export const lesson05: Lesson = {
    title: "Writing White Papers & Tech Manifestos",
    grammar: {
        title: "Formal Argumentation & Visionary Prose",
        explanation: "White papers and manifestos require a formal, authoritative, and persuasive tone. The goal is to present a well-researched argument and a compelling vision for the future.\n\n- **Declarative Thesis**: Start with a strong, clear thesis statement. 'We contend that...'\n- **Evidence-Based Arguments**: Support your claims with data, research, and logical reasoning. 'The data unequivocally shows...'\n- **Visionary Framing**: Use future-focused and metaphorical language to paint a picture of the future your idea will create. 'This is not an incremental change; it is the dawn of a new paradigm.'",
        examples: [
            "This paper **argues that** the current model of centralized data is fundamentally broken.",
            "Our vision **is one of a** user-centric internet where individuals control their own data.",
            "The evidence **suggests that** this transition is not only possible, but inevitable."
        ],
        commonMistakes: [
            {
                incorrect: "This paper argues the current model is broken.",
                correct: "This paper argues that the current model is broken.",
                explanation: "When using a reporting verb like 'argues', 'contends', or 'suggests' followed by a clause, it is more formal and grammatically complete to include the conjunction 'that'."
            },
            {
                incorrect: "Our vision is a user-centric internet.",
                correct: "Our vision is one of a user-centric internet.",
                explanation: "Using the structure 'is one of a...' is a more formal and sophisticated way to present a vision or a concept, adding a layer of rhetorical weight to the statement."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The evidence suggests ___ this transition is not only possible, but inevitable.",
            options: ["if", "that", "so"],
            answer: "that"
        }
    },
    vocabulary: [
        { item: "white paper", explanation: "An authoritative report or guide that informs readers concisely about a complex issue and presents the issuing body's philosophy on the matter.", example: "We are publishing a white paper on the future of decentralized identity." },
        { item: "manifesto", explanation: "A public declaration of policy and aims, especially one issued before an election or by a political party or movement.", example: "The Agile Manifesto changed how we build software." },
        { item: "thesis", explanation: "(Recycled) A statement or theory that is put forward as a premise to be proved.", example: "The central thesis of the manifesto is that collaboration is key." },
        { item: "call to action", explanation: "An instruction to the audience to provoke an immediate response.", example: "The manifesto ends with a powerful call to action for the developer community." },
        { item: "evidence-based", explanation: "Based on the conscientious use of current best evidence in making decisions.", example: "All claims in the white paper must be evidence-based." },
        { item: "prognostication", explanation: "The action of prophesying future events.", example: "The paper avoids wild prognostication and focuses on current trends." }
    ],
    scenario: "You are a thought leader in your field. Write the abstract and introduction for a 'Tech Manifesto' that calls for a fundamental change in how software is developed or used.",
    speaking: "Prepare a 1-minute speech summarizing your manifesto. Your goal is to inspire your audience to read the full document and join your movement.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "lay out", explanation: "(Recycled) To present a plan or argument clearly.", example: "The white paper lays out our vision for the next decade." },
        { item: "call for", explanation: "To publicly ask for something to happen.", example: "The manifesto calls for a renewed focus on software craftsmanship." }
    ],
    compoundWords: [
        { item: "paradigm shift", explanation: "(Recycled) A fundamental change in approach or underlying assumptions.", example: "Our white paper describes an impending paradigm shift." }
    ],
    didYouKnow: "Many of the most influential ideas in tech were introduced via manifestos. 'A Cypherpunk's Manifesto' (1993) anticipated the need for privacy-enhancing technologies like cryptocurrencies, and 'The Cluetrain Manifesto' (1999) predicted the impact of the internet on the relationship between businesses and consumers.",
    readingActivity: {
        title: "Reading: A Tech Manifesto",
        text: "**The Manifesto for Sustainable Software**\n\nFor too long, our industry has prioritized speed and features above all else. This paper **argues that** this approach is unsustainable. The result is a digital world of bloated, inefficient, and insecure software.\n\nOur vision **is one of a** more responsible and durable digital future. We **call for** a new paradigm: 'Software Craftsmanship'. This is not an incremental change, but a fundamental shift in our values. The evidence is clear: well-crafted, efficient software is not only better for our users, but also for our planet. We invite you to join us in building this future.",
        comprehensionQuestions: [
            { question: "What does the manifesto argue is the problem with the current approach?", answer: "That it prioritizes speed and features, leading to inefficient and insecure software." },
            { question: "What is the new paradigm the manifesto calls for?", answer: "'Software Craftsmanship'." }
        ]
    }
};