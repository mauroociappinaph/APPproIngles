import { Lesson } from '../../../../types';

export const lesson06: Lesson = {
    title: "HealthTech & Bioinformatics",
    grammar: {
        title: "Reporting Findings to a Global Board",
        explanation: "When presenting to a board, use formal, objective language. The passive voice is used to report processes ('Data is anonymized'), and strong, data-backed statements are used to report findings ('The analysis confirms...').",
        examples: [
            "All patient data **is anonymized** in accordance with international privacy laws.",
            "The algorithm **was validated** against a control group of 10,000 patients.",
            "The findings **conclusively demonstrate** a 30% improvement in diagnostic accuracy.",
            "This report **will be submitted** to the regulatory authorities."
        ],
        commonMistakes: [
            {
                incorrect: "The findings demonstrate conclusive a 30% improvement.",
                correct: "The findings conclusively demonstrate a 30% improvement.",
                explanation: "Use the adverb form ('conclusively') to modify the verb ('demonstrate')."
            },
            {
                incorrect: "The report will submitted to the authorities.",
                correct: "The report will be submitted to the authorities.",
                explanation: "The future passive voice requires 'will be' + past participle."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The algorithm ___ against a control group of 10,000 patients.",
            options: ["validated", "was validated", "is validate"],
            answer: "was validated"
        }
    },
    vocabulary: [
        { item: "healthtech", explanation: "The use of technology (databases, mobile devices, AI) to improve the delivery, payment, and/or consumption of care.", example: "Our company is a leader in the healthtech sector." },
        { item: "patient", explanation: "(Recycled) A person receiving medical treatment.", example: "Patient privacy is our utmost priority." },
        { item: "privacy", explanation: "(Recycled) The right of people to control information about themselves.", example: "We have implemented a strict privacy policy." },
        { item: "algorithm", explanation: "(Recycled) A set of rules used by a computer, especially for making calculations or predictions.", example: "The diagnostic algorithm has a 95% accuracy rate." },
        { item: "report", explanation: "(Recycled) A formal account of the results of an investigation.", example: "The final report will be presented to the board of directors." },
        { item: "bioinformatics", explanation: "(Recycled) The science of analyzing complex biological data, like genetic codes.", example: "Our bioinformatics platform is changing how research is done." },
        { item: "dashboard", explanation: "(Recycled) A visual display of the most important information.", example: "The research dashboard allows doctors to visualize the trial data." }
    ],
    scenario: "You are the head of R&D for a HealthTech company. You must present a report to the global board of directors on the successful results of an AI-driven bioinformatics project, ensuring you address the ethical handling of patient data.",
    speaking: "Prepare the opening of your presentation to the board. 'Good morning. This report outlines the final results of our bioinformatics initiative. The key takeaway is that our new algorithm can predict disease risk with unprecedented accuracy, all while maintaining the strictest standards of patient privacy.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "data governance", explanation: "(Recycled) The overall management of the availability, usability, integrity, and security of data.", example: "Our healthtech platform has a robust data governance framework." },
        { item: "regulatory compliance", explanation: "Adherence to laws, regulations, guidelines and specifications relevant to a business.", example: "Regulatory compliance is non-negotiable in the healthtech industry." }
    ],
    didYouKnow: "In bioinformatics, one of the biggest challenges is not just analyzing the data, but integrating different types of data (genomics, proteomics, clinical data) into a single, coherent model. This requires a combination of deep biological knowledge and advanced data engineering.",
    readingActivity: {
        title: "Reading: A HealthTech Research Abstract",
        text: "**Objective**: To evaluate the efficacy of a new AI algorithm for early disease detection.\n\n**Methods**: A diagnostic algorithm **was developed** using machine learning. It **was trained** on a dataset of 50,000 anonymized patient records. The model's performance **was then validated** against a separate control group.\n\n**Results**: The findings **conclusively demonstrate** that the algorithm can identify disease markers with 98% accuracy. This is a 25% improvement over traditional methods. All patient data **was handled** in full compliance with international privacy regulations.\n\n**Conclusion**: This bioinformatics tool shows significant promise for improving patient outcomes.",
        comprehensionQuestions: [
            { question: "How was the algorithm's performance validated?", answer: "It was validated against a separate control group." },
            { question: "What do the findings 'conclusively demonstrate'?", answer: "That the algorithm can identify disease markers with 98% accuracy." }
        ]
    }
};