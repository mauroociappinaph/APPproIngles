import { Lesson } from '../../../types';

export const lesson07: Lesson = {
    title: "Basic Documentation & Notes",
    grammar: {
        title: "Writing Simple Instructions & Comments",
        explanation: "To write clear instructions, use the **imperative** (the base form of the verb). For comments in your notes, you can use the **Simple Present** to describe what something does.",
        usage: "This is essential for writing clear README files, checklists, or comments in your code. Simple, direct language is the most effective.",
        examples: [
            "**Open** the 'config' file.",
            "**Copy** the API key.",
            "This function **calculates** the total price.",
            "**Write down** the steps in a document."
        ],
        commonMistakes: [
            {
                incorrect: "You should to open the file.",
                correct: "Open the file.",
                explanation: "For direct instructions, the imperative is the clearest and most common form. Avoid adding extra words."
            },
            {
                incorrect: "This function it calculates the price.",
                correct: "This function calculates the price.",
                explanation: "The subject is 'This function'. You don't need to add 'it'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ the API key.",
            options: ["Copying", "Copy", "To copy"],
            answer: "Copy"
        }
    },
    vocabulary: [
        { item: "note", explanation: "A brief record of facts, topics, or thoughts, written to help you remember something.", example: "I will make a note of that." },
        { item: "thoughts", explanation: "(plural noun) Your ideas or opinions about something.", example: "What are your thoughts on this new design?" },
        { item: "process", explanation: "A series of actions or steps taken to achieve a specific goal.", example: "The onboarding process is very simple.", pronunciation: "/ˈproʊsɛs/" },
        { item: "achieve", explanation: "To successfully reach a goal, usually by effort, courage, or skill.", example: "We need to set clear goals that we can achieve this quarter.", pronunciation: "/əˈtʃiːv/" },
        { item: "checklist", explanation: "A list of items required or things to do, used as a reminder.", example: "I created a checklist for the deployment process." },
        { item: "doc (document)", explanation: "A piece of written, printed, or electronic matter that provides information or evidence.", example: "Please, read the doc before you start." },
        { item: "step", explanation: "One of a series of actions taken to achieve something.", example: "The first step is to install the software." },
        { item: "guide", explanation: "A document that provides information or instructions.", example: "I wrote a short guide for new employees." },
        { item: "screenshot", explanation: "An image taken of the contents of a computer screen.", example: "Add a screenshot to the documentation to make it clearer.", pronunciation: "/ˈskriːnʃɒt/" },
        { item: "markup", explanation: "A system of symbols (like HTML tags or Markdown syntax) used to format a document.", example: "Markdown is a simple markup language for writing documentation.", pronunciation: "/ˈmɑːrkʌp/" },
        { item: "bullet point", explanation: "A symbol (like • or *) used to introduce items in a list.", example: "Use bullet points to make the steps easier to read." },
        { item: "render", explanation: "The process of a computer generating an image or formatted text from a model or markup.", example: "GitHub will automatically render your Markdown file.", pronunciation: "/ˈrɛndər/" },
        { item: "to aid", explanation: "(Formal verb) To help or support.", example: "These notes are to aid your memory.", pronunciation: "/eɪd/" },
    ],
    scenario: "Documenting a simple, repetitive process for a new team member during their onboarding, like how to connect to the test database.",
    speaking: "Let me show you the process. First, open the document with the instructions. Step one is to copy the password. I will write down a checklist for you.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "write down", explanation: "To write something on a screen or paper so that you do not forget it.", example: "Let me write down the process for you." },
        { item: "break down", explanation: "To divide something into smaller, more manageable parts.", example: "Let's break down the process into simple steps." }
    ],
    compoundWords: [
        { item: "step-by-step", explanation: "(Adjective/Adverb) Describes a process that happens one stage at a time, in a specific order. Essential for clear instructions.", example: "This is a step-by-step guide to installing the software." },
        { item: "how-to guide", explanation: "A type of document that explains how to perform a specific task. Its goal is to teach the user.", example: "I found a useful how-to guide online for setting up my environment." }
    ],
    didYouKnow: "In tech, documentation is often written in 'Markdown' (.md), a lightweight markup language. It allows you to format text using simple syntax, like using '#' for a heading or '*' for a bullet point. Websites like GitHub automatically render Markdown files, making them easy to read.",
    readingActivity: {
        title: "Reading: A How-To Guide",
        text: "## How to Request Vacation Days\n\nThis guide explains the process for requesting time off.\n\n*   **Step 1**: Open the company's HR portal.\n*   **Step 2**: Navigate to the 'Time Off' section.\n*   **Step 3**: Click the 'New Request' button.\n*   **Step 4**: Enter the start and end dates for your vacation.\n*   **Step 5**: Submit the request for approval.\n\nThis process is simple. This document is to aid new employees.",
        comprehensionQuestions: [
            { question: "What is the first step of the process?", answer: "Open the company's HR portal." },
            { question: "What information do you need to enter in Step 4?", answer: "The start and end dates for your vacation." }
        ]
    },
    functionalChunks: {
        title: "Functional Chunks: Creating a Checklist",
        chunks: [
            { chunk: "First, you need to...", usage: "To start the first step." },
            { chunk: "The next step is to...", usage: "To introduce the following step." },
            { chunk: "After that, make sure you...", usage: "To give an instruction that follows another." },
            { chunk: "Finally, you should...", usage: "To describe the last step." },
        ]
    }
};