import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "Data Governance & Big Data",
    grammar: {
        title: "Reporting, Compliance & Comparing Datasets",
        explanation: "Use formal language for reporting on data governance. Modals of obligation ('must', 'shall') are key for compliance. Use comparatives to discuss datasets and their quality or suitability.",
        examples: [
            "Our data governance framework **mandates** that all personal data **be** encrypted.",
            "This dataset is **larger**, but the other one is **more accurate**.",
            "We **must ensure** compliance with GDPR across all jurisdictions.",
            "The audit **revealed** a non-compliance issue in our data retention policy."
        ],
        commonMistakes: [
            {
                incorrect: "This dataset is more large, but the other is more accurate.",
                correct: "This dataset is larger, but the other one is more accurate.",
                explanation: "For short, one-syllable adjectives like 'large', form the comparative by adding '-r' or '-er' (larger), not by using 'more'."
            },
            {
                incorrect: "We must to ensure compliance with GDPR.",
                correct: "We must ensure compliance with GDPR.",
                explanation: "After the modal verb 'must', use the base form of the verb ('ensure') without 'to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "We ___ ensure compliance with GDPR across all jurisdictions.",
            options: ["can", "should", "must"],
            answer: "must"
        }
    },
    vocabulary: [
        { item: "governance", explanation: "(Recycled) The framework of rules and processes for controlling a system.", example: "Data governance ensures that data is managed correctly and securely." },
        { item: "big data", explanation: "Extremely large data sets that may be analyzed computationally to reveal patterns, trends, and associations.", example: "We use specialized databases to handle our big data." },
        { item: "compliance", explanation: "(Recycled) The action of complying with a rule or law.", example: "Compliance with data privacy laws is not optional." },
        { item: "database", explanation: "(Recycled) An organized collection of data.", example: "The marketing database contains customer information." },
        { item: "GDPR", explanation: "(Recycled) General Data Protection Regulation.", example: "GDPR applies to any company processing the data of EU citizens." },
        { item: "analysis", explanation: "(Recycled) Detailed examination of the elements or structure of something.", example: "The analysis of the big data took weeks." },
        { item: "audit", explanation: "An official inspection of an organization's accounts or procedures.", example: "We are preparing for our annual data compliance audit." },
        { item: "dashboard", explanation: "(Recycled) A UI that presents key information at a glance.", example: "The compliance dashboard shows our real-time status." },
    ],
    scenario: "You are a Chief Data Officer presenting the quarterly data governance and compliance report to the global strategy board. You must explain a recent audit's findings and propose a plan for a new Big Data initiative.",
    speaking: "The recent audit revealed a minor non-compliance issue, which we have since rectified. Our analysis shows that a new Big Data initiative would give us a significant competitive advantage. However, we must ensure the governance framework is robust enough to handle the increased compliance risks associated with it.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "abide by", explanation: "(Recycled) To follow a rule or decision.", example: "All teams must abide by the data governance policy." },
        { item: "lay out", explanation: "(Recycled) To explain something clearly.", example: "I will now lay out the roadmap for our big data strategy." }
    ],
    compoundWords: [
        { item: "data integrity", explanation: "The maintenance of, and the assurance of the accuracy and consistency of, data over its entire life-cycle.", example: "Our governance policy is designed to ensure data integrity." },
        { item: "policy framework", explanation: "A set of documents that describe a 'big picture' of what a government or organization is trying to achieve.", example: "We need to update our data policy framework." }
    ],
    didYouKnow: "Data governance is crucial for 'data integrity'. A famous example of its failure was the NASA Mars Climate Orbiter in 1999. The spacecraft was lost because one engineering team used metric units while another used imperial units, causing a catastrophic navigation error. A good governance framework would have prevented this.",
    readingActivity: {
      title: "Reading: An Audit Report Summary",
      text: "The Q3 data governance audit was conducted last week. The analysis focused on compliance with GDPR and our internal data retention policies. One area of concern was identified: the marketing database contains records older than the two-year limit. This is a non-compliance issue that must be rectified immediately. A full report will be presented to the board.",
      comprehensionQuestions: [
        { question: "What was the main focus of the audit?", answer: "Compliance with GDPR and internal data retention policies." },
        { question: "What was the non-compliance issue that was identified?", answer: "The marketing database contained records older than the two-year limit." }
      ]
    }
};