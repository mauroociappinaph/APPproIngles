import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "Spelling and Phonetics",
    grammar: {
        title: "The NATO Phonetic Alphabet",
        explanation: "In voice calls, letters can sound similar (e.g., B/P, D/T, M/N). The NATO phonetic alphabet is a standard way to spell out words to avoid confusion, especially with names, codes, or technical terms.",
        // FIX: Added missing 'examples' property to conform to the GrammarFocus type.
        examples: [
            "A: 'My name is Maja.' B: 'Could you spell that for me?' A: 'Certainly. Mike, Alfa, Juliett, Alfa.'",
            "The ticket number is 'J-52'. That's Juliett, dash, Five, Two.",
            "Please confirm the server name: 'Bravo-Two-Niner'."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "How would you spell 'Git' using the phonetic alphabet?",
            options: ["Golf, India, Tango", "Gamma, Iodine, Theta", "George, Item, Tom"],
            answer: "Golf, India, Tango"
        }
    },
    vocabulary: [
        { item: "phonetic alphabet", explanation: "A list of words used to identify letters in a voice communication.", example: "Let's use the phonetic alphabet to be clear." },
        { item: "spell out", explanation: "To say or write the letters of a word in order.", example: "Could you spell out your last name for me?" },
        { item: "ambiguous", explanation: "Not clear or decided.", example: "The pronunciation of that name is ambiguous." },
        { item: "clarity", explanation: "The quality of being easy to see, hear, or understand.", example: "Using the phonetic alphabet improves clarity." },
        { item: "Alfa, Bravo, Charlie...", explanation: "The words used in the NATO phonetic alphabet.", example: "A is for Alfa, B is for Bravo, C is for Charlie." }
    ],
    scenario: "You are on a support call with an international client. You need to communicate a complex license key (e.g., 'G5-PQZ-7') clearly.",
    speaking: "My license key is: Golf, Five, dash, Papa, Quebec, Zulu, dash, Seven.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "get across", explanation: "To successfully communicate an idea.", example: "I couldn't get my point across because of the bad connection." }
    ],
    compoundWords: [
        { item: "voice call", explanation: "A telephone call.", example: "It's better to clarify this on a voice call." }
    ],
    didYouKnow: "The NATO phonetic alphabet is officially called the 'International Radiotelephony Spelling Alphabet'. While it's used by the military and in aviation, it's also extremely useful in international business to overcome different accents and pronunciations.",
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "An IT support agent.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l03_accent_us.mp3",
        transcript: "Okay, so the error code is 'Bravo-Kilo-Six'. I'll repeat: that's Bravo, Kilo, Six."
      },
      {
        accent: "British English (UK)",
        speakerBio: "An IT support agent.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l03_accent_uk.mp3",
        transcript: "Right, could you spell that out for me using the phonetic alphabet? The line is quite bad."
      },
      {
        accent: "German English (DE)",
        speakerBio: "A user on a support call.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l03_accent_de.mp3",
        transcript: "My name is Wolfgang. That is Whiskey, Oscar, Lima, Foxtrot, Golf, Alfa, November, Golf."
      }
    ],
    readingActivity: {
        title: "Reading: A Support Chat",
        text: "Support: 'What is the reference code on your screen?'\n\nUser: 'It's BZ-7K.'\n\nSupport: 'Sorry, I didn't catch that. Was that a P or a B at the beginning?'\n\nUser: 'It's a B. As in Bravo.'\n\nSupport: 'Got it. And was the last letter a K or a T?'\n\nUser: 'It's K, as in Kilo.'\n\nSupport: 'Thank you. So, to confirm: Bravo, Zulu, dash, Seven, Kilo.'\n\nUser: 'That is correct.'",
        comprehensionQuestions: [
            { question: "What was the initial confusion about?", answer: "The letters B/P and K/T." },
            { question: "How did the user clarify the letter 'B'?", answer: "By saying 'As in Bravo'." }
        ]
    }
};
