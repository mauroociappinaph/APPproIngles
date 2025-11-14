import { Lesson } from '../../../types';

export const lesson04: Lesson = {
    title: "Word Stress Basics",
    grammar: {
        title: "Stressing the Right Syllable",
        explanation: "Word stress is the emphasis you put on a specific syllable in a word. English is a stress-timed language, so correct word stress is critical for being understood. Incorrect stress can make a word completely unintelligible.\n\nFor two-syllable nouns and adjectives, the stress is often on the first syllable. For two-syllable verbs, it's often on the second.",
        examples: [
            "We have a new **PRO**ject. (noun)",
            "I need to re**PORT** a bug. (verb)",
            "Did you get the **RE**port? (noun)",
            "Please **LO**gin to the system. (verb - this is a common exception)"
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "In the noun '**PRO**ject', the stress is on the ___ syllable.",
            options: ["first", "second", "last"],
            answer: "first"
        }
    },
    vocabulary: [],
    scenario: "Listen to a native speaker say a list of tech words and identify which syllable is stressed.",
    speaking: "Read the following pairs of words aloud, stressing the correct syllable: 'a REcord' (noun) vs. 'to reCORD' (verb); 'an INcrease' (noun) vs. 'to inCREASE' (verb).",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [],
    pronunciationClinic: {
        title: "Word Stress in Common Tech Terms",
        explanation: "Let's focus on the stress for words you'll use every day.",
        examples: [
            { term: "de-PLOY", phonetic: "/dɪˈplɔɪ/", tip: "Stress the second syllable." },
            { term: "re-PORT", phonetic: "/rɪˈpɔːrt/", tip: "Stress the second syllable for the verb." },
            { term: "LO-gin", phonetic: "/ˈlɒɡɪn/", tip: "Stress the first syllable for both the noun and the verb." },
            { term: "COM-ment", phonetic: "/ˈkɒment/", tip: "Stress the first syllable for both the noun and the verb." },
            { term: "pro-JECT", phonetic: "/prəˈdʒekt/ (verb), /ˈprɒdʒekt/ (noun)", tip: "Stress changes between the verb and the noun!" }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "A native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l04_accent_us.mp3",
        transcript: "I need to rePORT this PROject's status. Please add a COMment before you dePLOY the code."
      },
      {
        accent: "British English (UK)",
        speakerBio: "A native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l04_accent_uk.mp3",
        transcript: "Can you give me a REport on the new PROject? I will reCORD your COMments."
      },
      {
        accent: "German English (DE)",
        speakerBio: "A non-native speaker.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m05_l04_accent_de.mp3",
        transcript: "I will dePLOY the new PROject. I will rePORT the status. Please LOgin and add a COMment."
      }
    ]
};
