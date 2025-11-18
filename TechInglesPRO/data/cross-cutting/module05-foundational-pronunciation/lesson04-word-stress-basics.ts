import { Lesson } from "../../../types"

export const lesson04: Lesson = {
  title: "Word Stress Basics",
  grammar: {
    title: "Stressing the Right Syllable",
    explanation:
      "Word stress is the emphasis you put on a specific syllable in a word. English is a stress-timed language, so correct word stress is critical for being understood. Incorrect stress can make a word completely unintelligible.\n\nFor two-syllable nouns and adjectives, the stress is often on the first syllable. For two-syllable verbs, it's often on the second.",
    examples: [
      "We have a new **PRO**ject. (noun)",
      "I need to re**PORT** a bug. (verb)",
      "Did you get the **RE**port? (noun)",
      "Please **LO**gin to the system. (verb - this is a common exception)",
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "In the noun '**PRO**ject', the stress is on the ___ syllable.",
      options: ["first", "second", "last"],
      answer: "first",
    },
  },
  vocabulary: [],
  scenario:
    "Listen to a native speaker say a list of tech words and identify which syllable is stressed.",
  speaking:
    "Read the following pairs of words aloud, stressing the correct syllable: 'a REcord' (noun) vs. 'to reCORD' (verb); 'an INcrease' (noun) vs. 'to inCREASE' (verb).",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [],
  compoundWords: [],
    didYouKnow: "In English, word stress affects meaning. For example, 'I have a new PROject' refers to a work initiative, while 'I have to proJECT my voice' means to speak louder. In technical language, misplacing stress can change a word from a computer verb to a completely different concept. Word Stress in Common Tech Terms Let's focus on the stress for words you'll use every day. de-PLOY /dɪˈplɔɪ/ Stress the second syllable.",
};
