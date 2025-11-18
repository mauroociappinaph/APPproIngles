import { Lesson } from '../../../types';

export const lesson05: Lesson = {
    title: "Bug Management & Triage",
    grammar: {
        title: "Comparatives (more important, higher)",
        explanation: "We use comparatives to compare the urgency or impact of different bugs. For short adjectives, add '-er' (e.g., higher). For long adjectives, use 'more' (e.g., more important).",
        examples: [
            "A critical bug is **more urgent than** a minor one.",
            "P0 is a **higher** priority than P2.",
            "This regression is **more serious** than the last one."
        ],
        commonMistakes: [
            {
                incorrect: "This bug is more high priority.",
                correct: "This bug has a higher priority.",
                explanation: "While 'high priority' is a compound adjective, it's more natural to say 'has a higher priority' or is 'a higher priority' when comparing."
            },
            {
                incorrect: "This bug is seriouser than the other one.",
                correct: "This bug is more serious than the other one.",
                explanation: "For longer adjectives with two or more syllables (like 'serious'), use 'more' to form the comparative, not '-er'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "A critical bug is ___ a minor one.",
            options: ["more urgent than", "urgenter than", "more urgent that"],
            answer: "more urgent than"
        }
    },
    vocabulary: [
        { item: "severity", explanation: "The impact of a bug on the system (e.g., critical, major, minor).", example: "What's the severity of this issue?" },
        { item: "priority", explanation: "The urgency with which a bug should be fixed (e.g., P0, P1, P2).", example: "We need to set the priority for this ticket." },
        { item: "critical / major / minor", explanation: "Levels of severity. 'Critical' blocks main functionality, 'major' is a serious problem, and 'minor' is a small or cosmetic issue.", example: "The app crashes, so it's a critical bug." },
        { item: "P0-P3", explanation: "Levels of priority. P0 is the highest (must be fixed now), and P3 is the lowest.", example: "This is a P0 bug; we need an immediate hotfix." },
        { item: "triage", explanation: "(From medicine) The process of evaluating, prioritizing, and assigning new bugs to the correct team.", example: "We have a bug triage meeting every morning.", pronunciation: "/ˈtriːɑːʒ/" },
        { item: "regression", explanation: "A bug in a feature that used to work correctly, often introduced by a recent code change.", example: "The last deployment introduced a regression in the login feature.", pronunciation: "/rɪˈɡreʃn/" },
        { item: "firefighting", explanation: "(Metaphor) The practice of dealing with problems as they arise rather than planning to avoid them; reacting to urgent issues.", example: "I spent all morning firefighting a production issue.", pronunciation: "/ˈfaɪərˌfaɪtɪŋ/" },
        { item: "workaround", explanation: "(Recycled) A temporary solution to a problem.", example: "Is there a workaround for this regression bug?" },
    ],
    scenario: "You are in a 'triage' meeting. Explain why a new bug should be considered high priority.",
    speaking: "This bug is critical because users can't complete a purchase. I think it should be a P0 priority.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "deal with", explanation: "To handle or resolve a problem.", example: "We need to deal with these critical bugs first." },
        { item: "assign to", explanation: "To give responsibility for a task to someone.", example: "Let's assign this ticket to the backend team." }
    ],
    compoundWords: [
        { item: "bug tracker", explanation: "The software used to manage and track the status of bugs (e.g., Jira, Trello).", example: "Please, create a ticket in the bug tracker." },
        { item: "hotfix", explanation: "(Recycled) An urgent fix deployed to production.", example: "A regression this critical requires a hotfix." }
    ],
    didYouKnow: "The word 'triage' comes from medical emergency rooms. Doctors must quickly evaluate new patients to decide who has the most urgent problem and needs to be treated first. In software, bug triage is the same idea: deciding which bugs are the most critical and need to be fixed first.",
    readingActivity: {
      title: "Reading: Bug Triage Notes",
      text: "Today's Triage Meeting:\n\n*   **Bug #501**: Users cannot log in. This is a **critical** severity. We set it to **P0 priority**. This is **more urgent than** all other issues.\n*   **Bug #502**: The company logo is the wrong color. This has **minor** severity. The priority is **P3**. This is **less serious than** the login bug.\n*   **Bug #503**: The search is slow. This has **major** severity. We will investigate, but the login bug is a **higher** priority.",
      comprehensionQuestions: [
        { question: "Which bug has the highest priority?", answer: "Bug #501, the login issue." },
        { question: "Which bug is less serious than the login bug?", answer: "Bug #502, the logo color issue." }
      ]
    },
    functionalChunks: {
        title: "Functional Chunks: Discussing Priority",
        chunks: [
            { chunk: "We need to set the priority for this ticket.", usage: "To state the need for a decision on a bug's urgency." },
            { chunk: "I think this should be a P0 because...", usage: "To propose a high priority and give a reason." },
            { chunk: "What's the severity of this issue?", usage: "To ask about the impact of a bug on the system." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Brenda, QA Lead from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m05_l05_accent_us.mp3",
        transcript: "Okay team, let's triage these new bugs. This one looks like a higher priority because it's a regression. The severity is major, so let's make it a P1."
      },
      {
        accent: "British English (London)",
        speakerBio: "Nigel, Product Manager from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m05_l05_accent_uk.mp3",
        transcript: "Right, this new bug is critical, it's blocking the main user flow. The priority must be P0. It's more urgent than the other issues."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Friedrich, Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m05_l05_accent_de.mp3",
        transcript: "I think this bug has a minor severity. It is only a visual problem. The priority can be P3. It is less important."
      }
    ]
};