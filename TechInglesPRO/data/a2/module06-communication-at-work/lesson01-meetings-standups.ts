import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Meetings and Stand-ups",
    grammar: {
        title: "Future with 'will' / 'going to'",
        explanation: "**will**: for spontaneous decisions, predictions, or offers. ('I **will** help you.').\n**be going to**: for plans and intentions already decided. ('I **am going to** work on this task today.')",
        examples: ["I **am going to** refactor this component today.", "After this, I **will** check my emails.", "The meeting **will** probably be short."],
        commonMistakes: [
            {
                incorrect: "I am going to working on this ticket.",
                correct: "I am going to work on this ticket.",
                explanation: "After 'be going to', always use the base form of the verb (work, not working)."
            },
            {
                incorrect: "I will to help you.",
                correct: "I will help you.",
                explanation: "After modal verbs like 'will', always use the base form of the verb without 'to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "After this, I ___ check my emails.",
            options: ["am going to", "will", "will to"],
            answer: "will"
        }
    },
    vocabulary: [
        { item: "update", explanation: "Information about the progress of something.", example: "I will give an update on my progress." },
        { item: "progress", explanation: "The forward movement towards completing a task.", example: "I made good progress yesterday.", pronunciation: "/ˈproʊɡrɛs/" },
        { item: "blocker", explanation: "Something that prevents you from continuing your work. A key concept in daily stand-ups.", example: "I have a blocker, I need the API key.", pronunciation: "/ˈblɒkər/" },
        { item: "ticket", explanation: "Synonym for 'issue'; a task or bug registered in a tracking system.", example: "I am working on ticket JIRA-123." },
        { item: "agenda", explanation: "A list of topics to be discussed in a meeting.", example: "What's on the agenda for today's meeting?", pronunciation: "/əˈdʒɛndə/" },
        { item: "action item", explanation: "A specific task assigned to a person to be completed after a meeting.", example: "The main action item is to update the documentation." },
        { item: "sprint", explanation: "(Recycled) A short period of work.", example: "Let's review the progress for this sprint."},
        { item: "developer", explanation: "(Recycled) A person who writes code.", example: "Each developer will give an update."},
    ],
    scenario: "Participate in a daily stand-up meeting.",
    speaking: "Yesterday I finished the ticket for the login page. Today I am going to work on the user profile. I have no blockers.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "bring up", explanation: "To mention a topic in a conversation.", example: "I will bring up this issue in the meeting." },
        { item: "wrap up", explanation: "To finish or conclude something.", example: "Let's wrap up the meeting in five minutes." },
        { item: "call off", explanation: "To cancel an event.", example: "They had to call off the meeting." },
        { item: "get through", explanation: "To finish or complete a task or amount of work.", example: "We have a lot of tickets to get through this sprint." }
    ],
    compoundWords: [
        { item: "stand-up", explanation: "A short, daily meeting to synchronize the team.", example: "Our stand-up is at 9 AM." },
        { item: "time tracker", explanation: "A tool to record the time you spend on tasks.", example: "I forgot to start my time tracker." }
    ],
    didYouKnow: "A 'blocker' in a stand-up is a critical concept. In technical terms, a blocker is anything that prevents a process from continuing. This could be a 'blocking' line of code that stops other code from executing, or a network request that 'blocks' the user interface from updating.",
    readingActivity: {
        title: "Reading: Meeting Action Items",
        text: "Summary of today's meeting:\n\n*   **Plan**: We **are going to** start the new feature next week. The agenda is already set.\n*   **Maria's Task**: Maria finished her ticket. She **is going to** work on the documentation now.\n*   **Leo's Task**: Leo has a blocker. He needs the API key. Sarah said, 'I **will** send it to you after the meeting.'\n*   **Action Item**: The main action item is for everyone to review the new design proposal.",
        comprehensionQuestions: [
            { question: "What is Maria going to work on now?", answer: "She is going to work on the documentation." },
            { question: "Who will send the API key to Leo?", answer: "Sarah will send it." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Kevin, Developer from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m06_l01_accent_us.mp3",
        transcript: "Morning! So, yesterday I made good progress on my ticket. Today I'm going to finish it. I don't have any blockers."
      },
      {
        accent: "British English (London)",
        speakerBio: "Fiona, Developer from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m06_l01_accent_uk.mp3",
        transcript: "Morning all. Yesterday I wrapped up the documentation task. Today I'm going to start on the new API ticket. No blockers for me."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Matthias, Developer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m06_l01_accent_de.mp3",
        transcript: "Hello. Yesterday I continued my work on the database ticket. Today I will finish it. I have a blocker, I need the new API specification."
      }
    ]
};