import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Team Communication",
    grammar: {
        title: "can / can't (ability)",
        explanation: "We use 'can' to express ability or possibility. 'Can't' (cannot) is the negative form.",
        examples: ["I **can** fix this bug.", "She **can** help you with the API.", "We **can't** deploy today."],
        commonMistakes: [
            {
                incorrect: "I can for fix this bug.",
                correct: "I can fix this bug.",
                explanation: "After the modal verb 'can', always use the base form of the next verb without 'to' or 'for'."
            },
            {
                incorrect: "She no can help you.",
                correct: "She can't help you.",
                explanation: "The correct negative form is 'cannot' or the contraction 'can't'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "She ___ help you with the API.",
            options: ["can to", "can", "is can"],
            answer: "can"
        }
    },
    vocabulary: [
        { item: "email", explanation: "A message distributed by electronic means.", example: "I will send you an email with the details.", pronunciation: "/ˈiːmeɪl/" },
        { item: "message", explanation: "A short communication, often via a chat app.", example: "He sent me a message on Slack.", pronunciation: "/ˈmesɪdʒ/" },
        { item: "comment", explanation: "A written note or feedback, for example on a pull request or ticket.", example: "Please, read my comment on the issue.", pronunciation: "/ˈkɒment/" },
        { item: "feedback", explanation: "Information about performance or results, used for improvement.", example: "I received positive feedback on my work.", pronunciation: "/ˈfiːdbæk/" },
        { item: "thread", explanation: "A conversation or series of messages on a specific topic.", example: "Please reply in the same thread." },
        { item: "channel", explanation: "A conversation space in a chat app for a team or topic (e.g., #general).", example: "Let's discuss this in the #dev channel." },
        { item: "threading", explanation: "In computing, the process of a program splitting itself into two or more simultaneously running tasks (threads).", example: "Good use of threading can improve application performance.", pronunciation: "/ˈθrɛdɪŋ/" },
    ],
    scenario: "Communicating with your team asynchronously.",
    speaking: "I can't find the file. Can you send me the link in a message?",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "follow up", explanation: "To continue communication about something discussed before.", example: "I will follow up with an email tomorrow." },
        { item: "reply to", explanation: "To respond to a message or email.", example: "Please reply to my last message." },
        { item: "reach out to", explanation: "To initiate communication with someone.", example: "Feel free to reach out to me if you have questions." },
        { item: "get hold of", explanation: "(Informal) To find and speak to someone (contact); or to find and obtain something.", example: "I've been trying to get hold of the project manager all day.", pronunciation: "/ɡɛt hoʊld ʌv/" },
        { item: "loop someone in", explanation: "(Informal) To include someone in a conversation or communication, like an email or chat thread.", example: "Can you loop me in on that email thread?", pronunciation: "/luːp sʌmwʌn ɪn/" },
        { item: "send over", explanation: "(Informal) To send something, especially electronically.", example: "I've finished the report. I'll send it over to you now." }
    ],
    compoundWords: [
        { item: "chat thread", explanation: "A conversation or series of messages about a specific topic.", example: "Let's discuss this in the chat thread." },
        { item: "inbox zero", explanation: "A rigorous approach to email management that aims to keep the inbox empty at all times.", example: "I try to reach inbox zero every day to stay organized." }
    ],
    didYouKnow: "The term 'chat thread' is related to the programming concept of 'threading'. In programming, 'threading' allows a program to split itself into multiple 'threads' or parallel lines of execution. Similarly, a 'chat thread' allows a conversation to split into a parallel line of discussion, keeping the main channel clean.",
    readingActivity: {
      title: "Reading: An Email to the Team",
      text: "Subject: Update on the new design\n\nHi Team,\n\nI sent the designer an email with our feedback. She can't make the changes today, but she can work on them tomorrow morning. Please read her comments in the #design channel thread.\n\nThanks,\nLeo",
      comprehensionQuestions: [
        { question: "Who did Leo send an email to?", answer: "He sent an email to the designer." },
        { question: "Where can the team read the designer's comments?", answer: "In the #design channel thread." }
      ]
    },
    listeningActivity: {
        title: "Listening: A Slack Message",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m04_l02_listening.mp3",
        transcript: "Hi Sarah, can you look at my comment on ticket #789? I can't reproduce the bug, so I think we can close the issue.",
        comprehensionQuestions: [
            { question: "What does the speaker want Sarah to do?", answer: "He wants her to look at his comment on ticket #789." },
            { question: "Why does he think they can close the issue?", answer: "Because he can't reproduce the bug." }
        ]
    },
    pronunciationClinic: {
      title: "Pronunciation Clinic: Communication Words",
      explanation: "Let's practice some key words for team communication.",
      examples: [
        { term: "mes-sage", phonetic: "/ˈmesɪdʒ/", tip: "The second syllable has a short 'i' sound, like in 'sit'." },
        { term: "com-ment", phonetic: "/ˈkɒment/", tip: "Stress the first syllable: 'COM-ment'." },
        { term: "feed-back", phonetic: "/ˈfiːdbæk/", tip: "Stress the first syllable: 'FEED-back'." }
      ]
    },
    globalAccentLab: [
      {
        accent: "British English (London)",
        speakerBio: "Chloe, Product Manager from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m04_l02_accent_uk.mp3",
        transcript: "Right, I'll send an email with the feedback. Can you follow up with a message in the main channel?"
      },
      {
        accent: "Australian English (Sydney)",
        speakerBio: "Liam, Developer from Sydney",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m04_l02_accent_au.mp3",
        transcript: "No worries, mate. I'll reach out to the designer. I can't do it today, but I'll get it done tomorrow."
      },
       {
        accent: "American English (California)",
        speakerBio: "Brian, Developer from California",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m04_l02_accent_us.mp3",
        transcript: "Hey, can you check your email? I sent you a message with my feedback. Just reply in the thread."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Gunter, Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m04_l02_accent_de.mp3",
        transcript: "I cannot find the comment. Can you send me a message on Slack with the link to the thread?"
      }
    ]
};
