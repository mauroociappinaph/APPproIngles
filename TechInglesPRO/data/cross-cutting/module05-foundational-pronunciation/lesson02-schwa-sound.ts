import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "The Schwa Sound /ə/",
    grammar: {
        title: "The Most Common Vowel Sound",
        explanation: "The schwa /ə/ is a weak, unstressed vowel sound that sounds like a short 'uh'. It's the most common vowel sound in English and is essential for a natural rhythm. It can be spelled with any vowel letter.",
        examples: [
            "**a**bout (/**ə**ˈbaʊt/)",
            "syst**e**m (/'sɪst**ə**m/)",
            "poss**i**ble (/'pɒs**ə**bl/)",
            "dev**e**lop**e**r (/dɪ'vɛl**ə**p**ə**r/)"
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The schwa sound /ə/ is a weak, ___ vowel sound.",
            options: ["stressed", "long", "unstressed"],
            answer: "unstressed"
        }
    },
    vocabulary: [],
    scenario: "Identify the schwa sound in a list of common tech words and practice pronouncing them.",
    speaking: "Read the following words aloud, focusing on the weak 'uh' sound of the schwa: 'about', 'system', 'developer', 'computer', 'support'.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    didYouKnow: "Most English words contain the 'schwa' sound (ə/uh), which is the most common vowel sound in English and appears in about half of all English syllables. Most English words contain the 'schwa' sound (ə/uh), which is the most common vowel sound in English and appears in about half of all English syllables. Most English words contain the 'schwa' sound (ə/uh), which is the most common vowel sound in English and appears in about half of all English syllables. Finding the Schwa The schwa appears in unstressed syllables. Learning to identify word stress will help you find the schwa. com-PU-ter",
            { term: "su-PPORT", phonetic: "/səˈpɔːrt/", tip: "The 'u' is a schwa sound: /səˈpɔːrt/." },
            { term: "a-GILE", phonetic: "/ˈædʒaɪl/", tip: "The 'i' can become a schwa sound in unstressed contexts: /ˈædʒəl/." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "A native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l02_accent_us.mp3",
        transcript: "The developer is working on the system. It's about a possible solution for the computer."
      },
      {
        accent: "British English (UK)",
        speakerBio: "A native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l02_accent_uk.mp3",
        transcript: "A developer is looking at a computer system to find a solution. Can you give me some support?"
      },
      {
        accent: "German English (DE)",
        speakerBio: "A non-native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l02_accent_de.mp3",
        transcript: "The system is about a new computer. The support for this is possible."
      }
    ]
};
