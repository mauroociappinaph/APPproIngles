import { Lesson } from '../../../types';

export const lesson06: Lesson = {
    title: "IT Routines & Reporting",
    grammar: {
        title: "Simple Present & Simple Past for Stand-ups",
        explanation: "In daily stand-ups, you use two main tenses:\n\n- **Simple Past**: to report what you completed ('Yesterday, I **fixed** the bug.').\n- **Simple Present**: to state your plan for today ('Today, I **work** on...').",
        usage: "This combination is the core of a daily stand-up report. It answers the two main questions: 'What did you do yesterday?' and 'What will you do today?'",
        examples: [
            "Yesterday, I **worked** on the login page.",
            "Today, I **work** on the user profile.",
            "Last week, we **finished** the sprint.",
            "I **have** a meeting every morning at 9 AM."
        ],
        commonMistakes: [
            {
                incorrect: "Yesterday I work on the bug.",
                correct: "Yesterday I worked on the bug.",
                explanation: "For completed actions in the past (like 'yesterday'), use the Simple Past tense."
            },
            {
                incorrect: "Today I worked on the new feature.",
                correct: "Today I work on the new feature.",
                explanation: "When stating your plan for today in a stand-up, it's common and natural to use the Simple Present."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Last week, we ___ the sprint.",
            options: ["finish", "finished", "are finishing"],
            answer: "finished"
        }
    },
    vocabulary: [
        { item: "stand-up meeting", explanation: "A short, daily team meeting to synchronize activities. The name comes from the practice of standing up to keep the meeting brief.", example: "In the stand-up meeting, I reported my progress." },
        { item: "meeting", explanation: "(Recycled) An event where people discuss topics.", example: "The daily stand-up is a short meeting." },
        { item: "deploy", explanation: "(Recycled) To put software into production.", example: "We deployed the new version last Friday." },
        { item: "break", explanation: "A short rest from work.", example: "I usually take a break at 11 a.m." },
        { item: "deadline", explanation: "(Recycled) The final time to complete something.", example: "I finished the task before the deadline." },
        { item: "report", explanation: "An oral or written account of progress.", example: "I gave my report in the stand-up meeting." },
        { item: "onboarding", explanation: "The process of integrating a new employee into an organization, including teaching them about the company's processes and tools.", example: "The new developer's onboarding starts next week." },
    ],
    scenario: "Participate in a 'daily standup' or give a weekly progress report ('planning' or 'weekly reporting').",
    speaking: "Yesterday I fixed the bug on the homepage. Today I work on the new user profile feature. I have no blockers.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "catch up", explanation: "To get up to date with news or work.", example: "We had a meeting to catch up on the project's progress." },
        { item: "follow up", explanation: "To continue communication about something discussed earlier.", example: "She said she would follow up with an email." }
    ],
    compoundWords: [
        { item: "status report", explanation: "A document that details the current state of a project.", example: "I submitted my status report for the week." }
    ],
    didYouKnow: "The 'daily stand-up' meeting comes from agile methodologies like Scrum. The idea of standing up is to keep the meeting short and focused—if people are standing, they are less likely to get too comfortable and talk for a long time!",
    readingActivity: {
        title: "Weekly Report Email",
        text: "Hi team,\n\nThis is my report for the week.\n\nLast week, I **finished** the setup for the new database. I also **fixed** the critical bug on the checkout page. The deployment **was** successful.\n\nThis week, I **work** on the documentation for the new API. The deadline **is** on Friday.\n\nBest,\nAlex",
        comprehensionQuestions: [
            { question: "What did Alex finish last week?", answer: "He finished the setup for the new database and fixed a critical bug." },
            { question: "What does Alex work on this week?", answer: "He works on the documentation for the new API." }
        ]
    },
    listeningActivity: {
        title: "Daily Stand-up Update",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m02_l06_listening.mp3",
        transcript: "Morning. Yesterday I worked on ticket #256 and I finished it. So today I start the next task in the sprint. I have no blockers.",
        comprehensionQuestions: [
            { question: "What did the speaker do yesterday?", answer: "He worked on and finished ticket #256." },
            { question: "What is his plan for today?", answer: "He will start the next task in the sprint." }
        ]
    },
    pronunciationClinic: {
        title: "Pronunciation Clinic: Reporting Verbs",
        explanation: "Let's practice the past tense '-ed' endings, which can be tricky.",
        examples: [
            { term: "work**ed**", phonetic: "/wɜːkt/", tip: "The '-ed' sounds like a /t/ sound." },
            { term: "finish**ed**", phonetic: "/ˈfɪnɪʃt/", tip: "The '-ed' sounds like a /t/ sound." },
            { term: "deploy**ed**", phonetic: "/dɪˈplɔɪd/", tip: "The '-ed' sounds like a /d/ sound." },
            { term: "report**ed**", phonetic: "/rɪˈpɔːrtɪd/", tip: "The '-ed' sounds like /ɪd/ ('id')." }
        ]
    },
    functionalChunks: {
        title: "Functional Chunks: Handling Meeting Issues",
        chunks: [
            { chunk: "Sorry, my connection dropped for a moment.", usage: "To explain why you missed something in a virtual meeting." },
            { chunk: "Could you repeat that? I didn't catch the last part.", usage: "A polite way to ask for repetition." },
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Mike, Developer from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m02_l06_accent_us.mp3",
        transcript: "So yesterday I worked on the database connection. I finished that up, so today I'm working on the front-end part."
      },
      {
        accent: "British English (London)",
        speakerBio: "Sarah, Developer from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m02_l06_accent_uk.mp3",
        transcript: "Morning. Right, so yesterday I fixed the bug we discussed. Today I work on the unit tests for it. No blockers."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Lars, Developer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m02_l06_accent_de.mp3",
        transcript: "Yesterday, I deployed the new changes. Today, I write the report for the last sprint. The deadline is tomorrow."
      }
    ]
};