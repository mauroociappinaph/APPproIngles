import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "-s and -ed Endings",
    grammar: {
        title: "Pronouncing Regular Endings",
        explanation: "The pronunciation of the regular plural/third-person `-s` and past tense `-ed` endings changes based on the final sound of the word. Mastering these rules makes your speech sound much more natural.",
        examples: [
            "He **works** (/s/) here.",
            "The bug **logs** (/z/) are on the server.",
            "The app **crashes** (/ɪz/) often.",
            "I **fixed** (/t/) the bug.",
            "We **logged** (/d/) the error.",
            "I **wanted** (/ɪd/) to help."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The '-ed' ending in the word 'fix**ed**' is pronounced with a ___ sound.",
            options: ["/d/", "/t/", "/ɪd/"],
            answer: "/t/"
        }
    },
    vocabulary: [],
    scenario: "Practice reading a list of verbs in their plural and past tense forms, paying attention to the final sound.",
    speaking: "Read the following words aloud: 'clicks', 'runs', 'finishes', 'pushed', 'merged', 'tested'.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    didYouKnow: "The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The 3 Sounds of -s and -ed Here are the rules: -s ending",
            { term: "-ed ending", phonetic: "/t/, /d/, /ɪd/", tip: "Use /t/ after voiceless sounds (p, k, f, s, ʃ, tʃ). Use /d/ after voiced sounds (b, g, v, z, l, m, n, r, vowels). Use /ɪd/ after 't' and 'd' sounds." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "A native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l01_accent_us.mp3",
        transcript: "He fixed (/t/) the bugs (/z/). The app crashes (/ɪz/) sometimes. She wanted (/ɪd/) to help."
      },
      {
        accent: "British English (UK)",
        speakerBio: "A native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l01_accent_uk.mp3",
        transcript: "She logged (/d/) all the issues (/z/). He pushed (/t/) the changes. The test needed (/ɪd/) to be updated."
      },
      {
        accent: "German English (DE)",
        speakerBio: "A non-native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l01_accent_de.mp3",
        transcript: "The developer works (/s/) here. He fixed (/t/) the bugs (/z/). The test started (/ɪd/) one hour ago."
      }
    ]
};
