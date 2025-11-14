import { Lesson } from '../../../../types';

export const lesson14: Lesson = {
    title: "HealthTech & Bioinformatics",
    grammar: {
        title: "Explaining Data & Reporting Findings",
        explanation: "In HealthTech, it's crucial to report data findings accurately and explain processes clearly. Use the Present Simple Passive for processes ('Patient data is anonymized') and data-focused verbs for reporting ('The analysis reveals...').",
        examples: [
            "Patient data **is anonymized** before it **is processed** by the AI.",
            "The model **identifies** potential markers for the disease.",
            "Our analysis **reveals** a correlation between the genetic marker and the patient outcome.",
            "The final report **is generated** automatically."
        ],
        commonMistakes: [
            {
                incorrect: "The model identify potential markers.",
                correct: "The model identifies potential markers.",
                explanation: "The subject 'The model' is third-person singular, so the verb in the Present Simple needs an '-s' at the end."
            },
            {
                incorrect: "Our analysis reveal a correlation.",
                correct: "Our analysis reveals a correlation.",
                explanation: "The subject 'Our analysis' is a singular noun, so the verb needs an '-s'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The final report ___ generated automatically.",
            options: ["is", "are", "be"],
            answer: "is"
        }
    },
    vocabulary: [
        { item: "patient", explanation: "A person receiving or registered to receive medical treatment.", example: "The privacy of patient data is our highest priority." },
        { item: "AI", explanation: "(Recycled) Artificial Intelligence, used here for diagnostics or data analysis.", example: "The AI model helps doctors diagnose diseases earlier." },
        { item: "data", explanation: "(Recycled) Facts and statistics collected together for reference or analysis.", example: "We are analyzing the clinical trial data." },
        { item: "privacy", explanation: "(Recycled) The state of being free from public attention.", example: "We must ensure patient privacy at all times." },
        { item: "bioinformatics", explanation: "The science of collecting and analyzing complex biological data such as genetic codes.", example: "Bioinformatics is essential for modern genomic research." },
        { item: "report", explanation: "(Recycled) A document giving information or findings on a particular subject.", example: "The lab will send the report to the doctor." },
    ],
    scenario: "You are a bioinformatics specialist presenting the findings from an AI-driven analysis of genomic data to an international team of doctors and researchers.",
    speaking: "Our AI analyzed the genomic data from 1,000 patients. The report, which is generated automatically, shows a strong correlation between a specific genetic variant and the disease. This finding could lead to a new diagnostic tool.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "drill down into", explanation: "(Recycled) To examine something in greater detail.", example: "Let's drill down into the data for this patient cohort." },
    ],
    compoundWords: [
        { item: "clinical trial", explanation: "A research study in human volunteers to answer specific health questions.", example: "The new drug is currently in phase three of clinical trials." },
        { item: "data analysis", explanation: "The process of inspecting, cleaning, transforming, and modeling data to discover useful information.", example: "The data analysis is the most time-consuming part of the research." }
    ],
    didYouKnow: "'Anonymization' of patient data is a critical and complex process. Simply removing names is not enough. Other 'personally identifiable information' (PII) like addresses or even specific dates must be removed or altered to protect patient privacy while still allowing the data to be useful for research.",
    readingActivity: {
        title: "Reading: Abstract from a Scientific Article",
        text: "This report details the findings of our latest study. An AI model was trained on a dataset of 10,000 anonymized patient records. The data analysis reveals a previously unknown biomarker. This is a significant finding in the field of bioinformatics. The privacy of all patient data was maintained in accordance with international regulations.",
        comprehensionQuestions: [
            { question: "What was the AI model trained on?", answer: "A dataset of 10,000 anonymized patient records." },
            { question: "What did the data analysis reveal?", answer: "A previously unknown biomarker." }
        ]
    },
    listeningActivity: {
        title: "Listening: HealthTech Team Update",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l14_listening.mp3",
        transcript: "Okay team, quick update. The AI has finished processing the latest batch of patient data. The initial report indicates a high success rate for the new diagnostic algorithm. The bioinformatics team is now drilling down into the specifics. Remember, all data is to be handled with strict privacy protocols.",
        comprehensionQuestions: [
            { question: "What does the initial report indicate?", answer: "A high success rate for the new diagnostic algorithm." },
            { question: "What is the bioinformatics team doing now?", answer: "They are drilling down into the specifics of the data." }
        ]
    },
};