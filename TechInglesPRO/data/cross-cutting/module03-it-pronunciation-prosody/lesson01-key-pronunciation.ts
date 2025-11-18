import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Key IT Pronunciation & Prosody",
    grammar: {
        title: "Phonetics, Stress, and Prosody",
        explanation: "Correct pronunciation and word stress are crucial for being understood. The next level is **prosody**—the rhythm, stress, and intonation of your speech. Good prosody makes you sound natural and confident, and it helps the listener understand what is most important in your message.",
        examples: [
            "The data is stored in the **cache** (/kæʃ/).",
            "We follow an **agile** (/ˈædʒaɪl/) methodology.",
            "The login **route** (/raʊt/ or /ruːt/) is not working."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "How is the word 'cache' correctly pronounced?",
            options: ["/kæʃ/ (like cash)", "/kætʃ/ (like catch)", "/kæʃeɪ/ (like cash-ay)"],
            answer: "/kæʃ/ (like cash)"
        }
    },
    vocabulary: [],
    scenario: "Practice reading a technical status update aloud, focusing on correct pronunciation and stressing the key words to add emphasis.",
    speaking: "Read the following list of words aloud: 'cache', 'GUI', 'agile', 'suite', 'route', 'pseudo-code', 'archive'.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    didYouKnow: "The International Phonetic Alphabet (IPA) was created in 1886 to provide a universal system for transcribing speech sounds across all languages. The International Phonetic Alphabet (IPA) was created in 1886 to provide a universal system for transcribing speech sounds across all languages. The International Phonetic Alphabet (IPA) was created in 1886 to provide a universal system for transcribing speech sounds across all languages. Pronunciation & Prosody Clinic Let's focus on common pronunciation challenges and how to use prosody to improve clarity. cache",
            { term: "agile", phonetic: "/ˈædʒaɪl/", tip: "The 'g' is soft (like in 'general'). It rhymes with 'fragile'." },
            { term: "suite", phonetic: "/swiːt/", tip: "Sounds like 'sweet', not 'suit'." },
            { term: "GUI", phonetic: "/ˈɡuːi/", tip: "Pronounced 'gooey', not by spelling out the letters G-U-I." },
            { term: "route", phonetic: "/raʊt/ or /ruːt/", tip: "Both 'rowt' (like 'out') and 'root' are common. 'Rowt' is more common in AmE for networking contexts." },
            { term: "archive", phonetic: "/ˈɑːrkaɪv/", tip: "The 'ch' is pronounced like a 'k'. 'AR-kive'." },
            { term: "pseudo-code", phonetic: "/ˈsuːdoʊ koʊd/", tip: "The 'p' is silent. 'SOO-doh code'." },
            { term: "Prosody & Emphasis", phonetic: "Pausing and stressing key words for clarity.", tip: "Example: 'The problem isn't the **data**... (pause) ...it's the **query**.' The pause and stress add emphasis and clarify your meaning." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "A developer explaining a problem.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m03_l01_accent_us.mp3",
        transcript: "The problem seems to be with the login route (rowt). I think we need to clear the cache. The GUI is completely frozen."
      },
      {
        accent: "British English (UK)",
        speakerBio: "A developer explaining a problem.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m03_l01_accent_uk.mp3",
        transcript: "We follow an agile methodology. I'm running the full test suite now. This whole module needs to be put in the archive."
      },
      {
        accent: "German English (DE)",
        speakerBio: "A developer explaining a problem.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m03_l01_accent_de.mp3",
        transcript: "I have written some pseudo-code to explain the logic. It describes the new route (root) for the data."
      }
    ]
};