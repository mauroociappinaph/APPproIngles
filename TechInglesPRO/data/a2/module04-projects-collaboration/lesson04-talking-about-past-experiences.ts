import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "Talking About Past Experiences",
    difficulty: "Beginner",
    grammar: {
        title: "Past Simple vs. Present Perfect",
        explanation: "To talk about your career, you use two key past tenses:\n\n" +
            "**1. Past Simple**: For finished actions at a specific time in the past. Use it with words like 'last year', 'in 2022', 'when I was at [company]'.\n" +
            "   - 'I **worked** at Google from 2020 to 2022.'\n\n" +
            "**2. Present Perfect**: For actions or experiences in the past without a specific time, or for actions that started in the past and continue to the present. Use it with words like 'for', 'since', 'ever', 'never'.\n" +
            "   - 'I **have worked** as a developer for five years.' (I am still a developer).",
        examples: [
            "Last year, I **visited** the company headquarters.",
            "I **have never used** that programming language.",
            "She **has worked** on many interesting projects.",
            "We **finished** the project two months ago."
        ],
        commonMistakes: [
            {
                incorrect: "I have worked at Google in 2020.",
                correct: "I worked at Google in 2020.",
                explanation: "When you mention a specific finished time in the past (like 'in 2020' or 'last year'), you must use the Past Simple."
            },
            {
                incorrect: "I work as a developer for five years.",
                correct: "I have worked as a developer for five years.",
                explanation: "To describe an action that started in the past and continues to the present (indicated by 'for' or 'since'), use the Present Perfect."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "We ___ the project two months ago.",
            options: ["have finished", "finished", "finish"],
            answer: "finished"
        }
    },
    vocabulary: [
        { item: "experience", explanation: "Knowledge or skill that you get from doing, seeing, or feeling things.", example: "I have a lot of experience with cloud technologies.", pronunciation: "/ɪkˈspɪəriəns/" },
        { item: "seeing", explanation: "(Gerund of 'see') In the context of 'experience', 'seeing' refers to gaining knowledge through observation and witnessing events or processes.", example: "A lot of my experience comes from seeing how senior developers solve problems." },
        { item: "role", explanation: "The position or purpose that someone has in a situation or organization.", example: "My previous role was 'Junior Developer'." },
        { item: "skill", explanation: "An ability to do an activity or job well.", example: "Problem-solving is a very important skill.", pronunciation: "/skɪl/" },
        { item: "achievement", explanation: "Something very good and difficult that you have succeeded in doing.", example: "My main achievement was leading the migration project.", pronunciation: "/əˈtʃiːvmənt/" },
    ],
    scenario: "You are in a job interview. The interviewer asks, 'Can you tell me about your experience?' Use the Past Simple and Present Perfect to describe your career history.",
    speaking: "I started my career in 2020. I worked as a junior developer for two years at my first company. Since then, I have worked as a mid-level developer, and I have learned a lot about system design.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "move on to", explanation: "To leave one job or task and start a new one.", example: "After two years, I moved on to a senior role." },
    ],
    compoundWords: [
        { item: "career path", explanation: "The progression of your professional life.", example: "I'm looking for a company with a clear career path." }
    ],
    didYouKnow: "When talking about experience in an interview, using the STAR method (Situation, Task, Action, Result) is very effective. You can use the Past Simple to describe the specific 'Situation' and 'Action' you took in a past project.",
    readingActivity: {
        title: "Reading: A Professional Bio",
        text: "Maria is a software developer with five years of experience. She **started** her career at a small startup in 2019. She **worked** there for two years and **learned** a lot about agile development.\n\nSince 2021, she **has worked** at a large tech company. In her current role, she **has focused** on backend development. She **has never worked** with frontend technologies, but she wants to learn. Her biggest achievement was when she **optimized** a database and **improved** performance by 50%.",
        comprehensionQuestions: [
            { question: "When did Maria start her career?", answer: "In 2019." },
            { question: "How long has she worked at her current company?", answer: "Since 2021." }
        ]
    },
    listeningActivity: {
        title: "Listening: An Interview Question",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m04_l04_listening.mp3",
        transcript: "Interviewer: 'So, tell me about your previous role. What did you work on at your last company?'\nCandidate: 'At my last company, I worked on the mobile application. I was part of the team that launched the first version.'",
        comprehensionQuestions: [
            { question: "What did the candidate work on at his last company?", answer: "The mobile application." },
            { question: "What team was he part of?", answer: "The team that launched the first version." }
        ]
    },
    pronunciationClinic: {
        title: "Pronunciation Clinic: Past Tense Endings",
        explanation: "The '-ed' ending has three different pronunciations: /t/, /d/, and /ɪd/. Let's practice.",
        examples: [
            { term: "work**ed**", phonetic: "/wɜːkt/", tip: "Ends with a /t/ sound because 'k' is a voiceless sound." },
            { term: "learn**ed**", phonetic: "/lɜːnd/", tip: "Ends with a /d/ sound because 'n' is a voiced sound." },
            { term: "visit**ed**", phonetic: "/ˈvɪzɪtɪd/", tip: "Ends with an /ɪd/ sound because 't' is the final sound of the base verb." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "An interviewer from New York.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m04_l04_accent_us.mp3",
        transcript: "So your resume says you've worked with Python for three years. Can you tell me about a project you've completed recently?"
      },
      {
        accent: "British English (UK)",
        speakerBio: "An interviewer from London.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m04_l04_accent_uk.mp3",
        transcript: "Right, I see you worked at your last company for four years. What was your greatest achievement during that time?"
      }
    ],
    functionalChunks: {
        title: "Functional Chunks: Describing Your Career",
        chunks: [
            { chunk: "I started my career as a...", usage: "To talk about your first professional role." },
            { chunk: "In my previous role, I was responsible for...", usage: "To describe your responsibilities at your last job." },
            { chunk: "I have X years of experience in...", usage: "To state the length of your experience in a specific area." }
        ]
    }
};