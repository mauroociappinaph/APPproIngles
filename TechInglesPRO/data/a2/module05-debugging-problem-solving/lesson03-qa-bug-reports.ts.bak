import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "QA Basics: Bug Reports & Checklists",
    grammar: {
        title: "Imperatives for Clear Steps",
        explanation: "When writing bug reports or checklists, use the imperative (the base form of the verb) to give clear, sequential instructions. This helps others reproduce the bug or follow the process without ambiguity.",
        examples: [
            "**Go to** the login page.",
            "**Enter** an invalid password.",
            "**Click** the 'Login' button.",
            "**Verify** that an error message is displayed."
        ],
        commonMistakes: [
            {
                incorrect: "First you go to the login page.",
                correct: "First, go to the login page.",
                explanation: "For step-by-step instructions, the imperative is the standard. Omitting the subject 'you' makes the instruction clearer and more direct."
            },
            {
                incorrect: "Then, you should to click the 'Login' button.",
                correct: "Then, click the 'Login' button.",
                explanation: "Avoid using modals like 'should' or adding 'to' in simple instructions. The imperative form is the most efficient way to write steps."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ an invalid password.",
            options: ["You enter", "To enter", "Enter"],
            answer: "Enter"
        }
    },
    vocabulary: [
        { item: "QA (Quality Assurance)", explanation: "The process of ensuring a product meets quality standards.", example: "The QA team is responsible for testing." },
        { item: "quality assurance", explanation: "The full name for QA. It refers to the systematic process of checking to see whether a product or service being developed is meeting specified requirements.", example: "Our quality assurance process is very strict." },
        { item: "test", explanation: "The action of checking if something works correctly.", example: "I need to run a test on the new feature." },
        { item: "bug report", explanation: "A document that describes a bug.", example: "Please write a detailed bug report." },
        { item: "checklist", explanation: "A list of items to be checked or done.", example: "Follow the QA checklist before every release." },
        { item: "fix", explanation: "(Recycled) To correct a bug.", example: "The developer needs to fix this bug." },
        { item: "steps to reproduce", explanation: "A set of clear, numbered instructions to make a bug happen again. This is the most critical part of a bug report.", example: "The bug report is useless without clear steps to reproduce." },
        { item: "expected result", explanation: "What the application should do.", example: "Expected result: The user logs in successfully." },
        { item: "actual result", explanation: "What the application actually does (the bug).", example: "Actual result: The application crashes." },
        { item: "sandbox", explanation: "An isolated testing environment that enables users to run programs or open files without affecting the application or system on which they run.", example: "You should test this in the QA sandbox first.", pronunciation: "/ˈsændbɒks/" },
        { item: "release", explanation: "(Recycled) A version of a product made available to users.", example: "This bug was found just before the release." },
        { item: "assertion", explanation: "In automated testing, a statement that a certain condition must be true at a specific point in the code.", example: "The test failed because the assertion was false.", pronunciation: "/əˈsɜːrʃən/" },
        { item: "ambiguity", explanation: "The quality of being open to more than one interpretation; inexactness.", example: "A good bug report has no ambiguity.", pronunciation: "/ˌæmbɪˈɡjuːəti/" },
    ],
    scenario: "You found a bug where the 'Cancel' button doesn't work on the profile page. Write a formal bug report with steps to reproduce, the expected result, and the actual result.",
    speaking: "Explain to a teammate how to reproduce a bug you found. Use clear, sequential steps. 'First, go to the profile page. Second, click the 'Edit' button...'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "quality assurance", explanation: "The full name for QA.", example: "Our quality assurance process is very strict." }
    ],
    didYouKnow: "In automated testing, the 'expected result' and 'actual result' are formalized in an 'assertion'. For example, a test might have a line like `assert(actualResult === expectedResult)`. If the actual result does not equal the expected result, the assertion fails, and the test fails, preventing the bug from going to production.",
    readingActivity: {
        title: "Reading: A Sample Bug Report",
        text: "**Title**: 'Cancel' button on profile page is not working.\n\n**Steps to Reproduce**:\n1. Log in to the application.\n2. Go to the 'Profile' page.\n3. Click the 'Edit Profile' button.\n4. Click the 'Cancel' button.\n\n**Expected Result**:\nThe application should return to the main profile view without saving any changes.\n\n**Actual Result**:\nNothing happens when the 'Cancel' button is clicked. The user is stuck on the edit page.",
        comprehensionQuestions: [
            { question: "What is the bug?", answer: "The 'Cancel' button on the profile page does not work." },
            { question: "What is the expected result?", answer: "The application should return to the main profile view." }
        ]
    },
    listeningActivity: {
        title: "Listening: QA Daily Stand-up",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m05_l03_qa_listening.mp3",
        transcript: "Morning team. Today I'm testing the new checkout feature. I found a bug and created a report, ticket number QA-123. The steps to reproduce are in the ticket. Now, I'm going through the QA checklist for the rest of the feature.",
        comprehensionQuestions: [
            { question: "What is the speaker testing today?", answer: "The new checkout feature." },
            { question: "What did the speaker do after finding a bug?", answer: "He created a report, ticket number QA-123." }
        ]
    },
    functionalChunks: {
        title: "Functional Chunks: Basic Sequencers",
        chunks: [
            { chunk: "First, ...", usage: "To start the first step in a process." },
            { chunk: "Then, ... / Next, ...", usage: "To describe the following steps." },
            { chunk: "After that, ...", usage: "To connect one step to the next." },
            { chunk: "Finally, ...", usage: "To describe the last step in a process." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "A QA tester explaining their work.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m05_l03_qa_us.mp3",
        transcript: "So, the actual result is that the app crashes. The expected result is that it should just close the modal. I put all the steps to reproduce in the bug report."
      },
      {
        accent: "British English (UK)",
        speakerBio: "A QA tester explaining their work.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m05_l03_qa_uk.mp3",
        transcript: "Right, I'm going through the quality assurance checklist now. I need to test every item on the list before I can approve the release."
      }
    ]
};