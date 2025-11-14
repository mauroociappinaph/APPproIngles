import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Roles and Responsibilities",
    grammar: {
        title: "Possessive 's for Roles & Ownership",
        explanation: "We use **'s** after a noun (usually a person or a role) to show possession or relationship.",
        usage: "Use the possessive 's to talk about who is responsible for what. It shows relationships and ownership in a team (e.g., 'This is **Sarah's** task', 'That is the **designer's** mockup').",
        examples: ["This is **John's** computer.", "The **designer's** mockups are ready.", "What is the **developer's** responsibility?"],
        commonMistakes: [
            {
                incorrect: "This is the computer of John.",
                correct: "This is John's computer.",
                explanation: "While 'the computer of John' is grammatically possible, it sounds very unnatural in English. The possessive 's is the standard and correct way to show possession for people."
            },
            {
                incorrect: "The mockups of the designer are ready.",
                correct: "The designer's mockups are ready.",
                explanation: "Use the possessive 's to show that the mockups belong to or were created by the designer. It is much more common and fluent."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "What is the ___ responsibility?",
            options: ["developer his", "of the developer", "developer's"],
            answer: "developer's"
        }
    },
    vocabulary: [
        { item: "designer", explanation: "Someone who designs the look and user experience of a product.", example: "The designer created the user interface." },
        { item: "mockup", explanation: "A visual model of what a website or app will look like. It is more detailed than a wireframe.", example: "Please review the new mockups for the homepage.", pronunciation: "/ˈmɒkʌp/" },
        { item: "QA (Quality Assurance)", explanation: "The person or team responsible for testing the software to ensure its quality.", example: "The QA team found a critical bug.", pronunciation: "/ˌkjuː ˈeɪ/" },
        { item: "DevOps", explanation: "A role that combines software development (Dev) and IT operations (Ops) to shorten the development lifecycle.", example: "The DevOps engineer is responsible for the CI/CD pipeline.", pronunciation: "/ˈdɛvɒps/" },
        { item: "Product Manager", explanation: "The person who defines the vision and strategy for a product.", example: "The Product Manager decides which features to build." },
        { item: "Team Lead", explanation: "The person who leads a team, often a senior developer.", example: "Our team lead helps us with technical challenges." },
    ],
    scenario: "Presenting your team members and their roles.",
    speaking: "This is Sarah, she's the team's designer. And that's Mark's desk, he is our DevOps expert.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "hand over", explanation: "To transfer responsibility for something to another person.", example: "I will hand over my tasks to you before I go on vacation." },
        { item: "take over", explanation: "To assume control or responsibility for something.", example: "She will take over as project manager next week." },
        { item: "report to", explanation: "To have someone as your direct boss or manager.", example: "I report to the Head of Engineering." },
    ],
    compoundWords: [
        { item: "team lead", explanation: "The person who leads a team, often a developer as well.", example: "Our team lead is very experienced." },
        { item: "code review", explanation: "The process of reviewing another developer's code.", example: "Code review is an important part of our process." }
    ],
    didYouKnow: "In many programming languages, the 'Single Responsibility Principle' states that a class or function should have only one specific responsibility. This makes the code easier to understand, test, and maintain, just like having clear roles in a team makes the work more efficient.",
    readingActivity: {
        title: "Reading: Team Introduction",
        text: "Hi everyone,\n\nI want to introduce our project team. Sarah is our **Product Manager**. The **Product Manager's** main responsibility is to define the features.\n\nJohn is our **Team Lead**. **John's** role is to guide the developers. Maria is the team's **designer**. Her job is to create the mockups. The **designer's** work is very important for the user interface.",
        comprehensionQuestions: [
            { question: "What is Sarah's role?", answer: "She is the Product Manager." },
            { question: "What is the designer's main job mentioned in the text?", answer: "To create the mockups." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Mark, Engineering Manager from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m03_l02_accent_us.mp3",
        transcript: "So on our team, Sarah is the designer. Her responsibility is the UI/UX. The DevOps engineer's job is to manage the infrastructure."
      },
      {
        accent: "British English (London)",
        speakerBio: "Helen, Product Manager from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m03_l02_accent_uk.mp3",
        transcript: "Right, so who's responsible for this? That's the QA team's job. My role as the Product Manager is to define the requirements."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Lukas, Team Lead from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m03_l02_accent_de.mp3",
        transcript: "This is Maria's task. She is our designer. The team lead's responsibility is to help the team with blockers."
      }
    ]
};