import { Lesson } from '@/types';

export const lesson02: Lesson = {
    title: "Portfolio & Personal Branding",
    grammar: {
        title: "Intensive Nominalization & Causative Passive",
        explanation: "For formal portfolio case studies and reports, use nominalization to sound more synthetic and objective. Use the causative passive to describe actions you managed or delegated.\n\n- **Nominalization**: 'We repositioned the product' -> 'The **strategic repositioning** of the product...'\n- **Causative Passive**: 'I arranged for a firm to audit the system' -> 'I **had the system audited** by an external firm.'",
        examples: [
            "The **strategic repositioning** of our flagship product **generated** unprecedented market traction.",
            "The **implementation** of a new CI/CD pipeline **resulted** in a 40% reduction in deployment time.",
            "We **had the user interface redesigned** based on the results of the user testing.",
            "This framework **was developed** in response to evolving industry demands."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Which sentence uses the causative passive?",
            options: ["We redesigned the UI.", "The UI was redesigned.", "We had the UI redesigned."],
            answer: "We had the UI redesigned."
        }
    },
    vocabulary: [
        { item: "portfolio", explanation: "A collection of your work that demonstrates your skills and experience.", example: "My portfolio showcases my best projects from the last five years." },
        { item: "personal brand", explanation: "The unique combination of skills and experiences that make you who you are.", example: "Building a personal brand is important for career growth." },
        { item: "thought leadership", explanation: "The expression of ideas that are recognized as influential and innovative.", example: "My blog is a key part of my thought leadership strategy." },
        { item: "case study", explanation: "A detailed account of a project, including the problem, process, and outcome.", example: "Each project in my portfolio is presented as a case study." },
        { item: "testimonials", explanation: "Formal statements testifying to your character and qualifications.", example: "I included client testimonials in my portfolio." },
        { item: "track record", explanation: "All the past achievements or failures of a person or organization.", example: "I have a proven track record of delivering complex projects on time." },
        { item: "strategic repositioning", explanation: "The act of changing the identity of a product or brand to a new position in the market.", example: "I led the strategic repositioning of our legacy product." },
        { item: "digital footprint", explanation: "The trail of data you leave behind online, which contributes to your professional reputation.", example: "A strong digital footprint with conference talks and a blog can boost your brand." },
        { item: "legacy", explanation: "(Recycled) Something handed down from a predecessor; here, the long-term impact of your work.", example: "The legacy of that project is the open-source framework we created." },
    ],
    scenario: "Update your personal brand statement and prepare a case study for a 'signature project'. The goal is to position yourself for a thought leadership role, highlighting your track record and the strategic repositioning you led.",
    speaking: "Practice a 60-second 'elevator pitch' for your personal brand. Who are you, what is your specialty, and what makes you unique?",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "walk through", explanation: "(Recycled) To guide someone through a process or story.", example: "Let me walk you through the design process for this project." }
    ],
    didYouKnow: "The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. case study",
        { item: "elevator pitch", explanation: "A short, persuasive speech that you can use to introduce yourself and your work.", example: "Every professional should have a polished elevator pitch." }
    ],
    readingActivity: {
        title: "Reading: Portfolio Case Study",
        text: "**Project**: Phoenix Platform Rearchitecture\n\n**Problem**: The legacy platform was monolithic, hindering rapid innovation. My task was to lead the transition to a microservices architecture.\n\n**Process**: The **implementation** was conducted in phases over 18 months. As the lead architect, I didn't write all the code myself; instead, I focused on high-level design and mentoring. For example, I **had the user interface redesigned** by our top UX team and **had the new database schema audited** by an external consultant.\n\n**Outcome**: The **transformation** resulted in a 60% increase in developer velocity and a 99.99% uptime. The **legacy** of this project is a scalable, resilient platform that is the foundation of our company's current success. This strategic initiative cemented my reputation for thought leadership in cloud-native architecture.",
        comprehensionQuestions: [
            { question: "What is an example of a task the author had done by someone else (causative passive)?", answer: "He had the user interface redesigned, or had the database schema audited." },
            { question: "What was the final, measurable outcome of the project?", answer: "A 60% increase in developer velocity and 99.99% uptime." }
        ]
    }
};