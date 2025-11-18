import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "The 'th' Sounds /θ/ and /ð/",
    grammar: {
        title: "Voiced and Voiceless 'th'",
        explanation: "English has two 'th' sounds, which can be difficult for many learners. The key is whether you use your vocal cords.\n\n- **/θ/ (voiceless)**: No vibration. Like the 'th' in 'think'. Your tongue tip is between your teeth, and you push air through.\n- **/ð/ (voiced)**: Vibration. Like the 'th' in 'this'. Your tongue is in the same position, but you make a sound with your vocal cords.",
        examples: [
            "I **th**ink (/θ/) **th**is (/ð/) is the right approach.",
            "**Th**ey (/ð/) went **th**rough (/θ/) the documentation.",
            "My bro**th**er (/ð/) works wi**th** (/θ/) them."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The 'th' sound in the word '**th**is' is ___.",
            options: ["voiced", "voiceless", "silent"],
            answer: "voiced"
        }
    },
    vocabulary: [],
    scenario: "Practice reading sentences that contain both 'th' sounds.",
    speaking: "Read this sentence aloud: 'I think that this method is better than the other one.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    didYouKnow: "The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. Practicing /θ/ and /ð/ Let's practice some common words. Voiceless /θ/",
            { term: "Voiced /ð/", phonetic: "this, that, the, they, them, with, another", tip: "Feel the vibration in your throat when you make this sound." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "A native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l03_accent_us.mp3",
        transcript: "I think that this method is the right one. They went through the documentation together with their brother."
      },
      {
        accent: "British English (UK)",
        speakerBio: "A native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l03_accent_uk.mp3",
        transcript: "Thank you for that. I think this other path is better for them. Let's think this through."
      },
      {
        accent: "German English (DE)",
        speakerBio: "A non-native speaker often replacing 'th' with /s/, /z/, or /d/.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l03_accent_de.mp3",
        transcript: "I sink zis method is better. Zey went through ze documentation. (Note: This demonstrates common substitution errors)."
      }
    ]
};
