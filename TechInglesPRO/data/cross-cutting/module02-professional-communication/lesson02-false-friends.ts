import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "False Friends (for Spanish Speakers)",
    grammar: {
        title: "Avoiding Common Pitfalls",
        explanation: "'False friends' (or 'false cognates') are words that look similar in two languages but have different meanings. Knowing them can save you from embarrassing or confusing situations.",
        examples: ["**Actually**, I think the problem is in the database (not 'currently').", "That's a very **sensible** idea (not 'sensitive').", "I didn't **realize** you were in the meeting (not 'make something real')."],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Which word means 'en realidad' or 'de hecho'?",
            options: ["Currently", "Actually", "Sensible"],
            answer: "Actually"
        }
    },
    vocabulary: [
        { item: "Actually vs. Currently", explanation: "**Actually** means 'en realidad' or 'de hecho'. **Currently** means 'actualmente'.", example: "I am currently working on a bug fix. Actually, it's more complex than I thought." },
        { item: "Sensible vs. Sensitive", explanation: "**Sensible** means 'sensato' or 'razonable'. **Sensitive** means 'sensible' (emotionally or physically).", example: "It's a sensible plan. Be careful, this is a sensitive topic." },
        { item: "Realize vs. Make real", explanation: "**To realize** means 'darse cuenta'. **To make something real** or **to carry out** means 'realizar'.", example: "I just realized I have another meeting." },
        { item: "Assist vs. Attend", explanation: "**To assist** means 'ayudar'. **To attend** means 'asistir a' (un evento).", example: "I will attend the conference. Can you assist me with my presentation?" },
        { item: "Carpet vs. Folder", explanation: "**Carpet** is a 'alfombra'. A **folder** is a 'carpeta'.", example: "I saved the file in the 'documents' folder. The new office has a blue carpet." },
        { item: "Support vs. Soportar/Soporte", explanation: "**To support** means 'apoyar' o 'dar soporte técnico'. **To endure/put up with** is 'soportar'.", example: "Our team supports the new API. I can't put up with this slow computer." }
    ],
    scenario: "You are in a code review. You want to say that a colleague's suggestion is reasonable and that you are currently implementing it. Write a comment using 'sensible' and 'currently' correctly.",
    speaking: "Correct the following sentence: 'I can't assist to the meeting because I have to realize a very sensitive task.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    didYouKnow: "Technical jargon speeds up communication among experts but can create barriers. Studies show that 'insider language' can improve team productivity by up to 20% when used appropriately. Technical jargon speeds up communication among experts but can create barriers. Studies show that 'insider language' can improve team productivity by up to 20% when used appropriately. Technical jargon speeds up communication among experts but can create barriers. Studies show that 'insider language' can improve team productivity by up to 20% when used appropriately. American English (US) A native speaker correcting a learner. https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l02_accent_us.mp3 That's a common mistake! You said you couldn't 'assist' the meeting. You should say 'attend'. 'Assist' means 'to help'.",
      },
      {
        accent: "British English (UK)",
        speakerBio: "A native speaker correcting a learner.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l02_accent_uk.mp3",
        transcript: "Just a quick tip, you said the topic was 'sensible'. I think you meant 'sensitive'. 'Sensible' means 'reasonable'."
      },
      {
        accent: "German English (DE)",
        speakerBio: "A non-native speaker making a mistake.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l02_accent_de.mp3",
        transcript: "Actually, I am working on this bug... Wait, no... I mean, 'currently' I am working on this bug."
      }
    ],
    readingActivity: {
        title: "Reading: A Confusing Conversation",
        text: "Alex (Spanish Speaker): 'I cannot assist to the meeting tomorrow.'\n\nBen (Native Speaker): 'Oh, okay. Do you need me to assist you with anything?'\n\nAlex: 'No, no. I mean I cannot go. I have to realize a task.'\n\nBen: 'You mean you have to carry out a task? Oh, I see. You mean you can't *attend* the meeting.'\n\nAlex: 'Yes, attend! Sorry. And actually, I am finished with the task.'\n\nBen: 'You mean *currently* you are finished? Or you're saying you *actually* finished it just now?'\n\nAlex: 'Ah, English is difficult! I mean... I finished the task right now.'",
        comprehensionQuestions: [
            { question: "What did Alex mean when he said he couldn't 'assist' to the meeting?", answer: "He meant he couldn't 'attend' the meeting." },
            { question: "What is the difference between 'actually' and 'currently'?", answer: "'Actually' means 'in reality' or 'in fact', while 'currently' means 'at the present time'." }
        ]
    }
};