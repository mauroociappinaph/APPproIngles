import { Lesson } from "../../../types";

export const lesson01: Lesson = {
  title: "British vs. American Tech Speak",
  grammar: {
    title: "Key Regional Differences",
    explanation:
      "While mostly mutually intelligible, British (BrE) and American (AmE) English have key differences in vocabulary, spelling, and grammar that are useful to know in a global team.\n\n- **Spelling**: BrE often uses `-our` (colour), `-re` (centre), and `-ise` (organise), while AmE uses `-or` (color), `-er` (center), and `-ize` (organize).\n- **Collective Nouns**: BrE often treats collective nouns (like 'team' or 'company') as plural ('The team **are** happy'), while AmE treats them as singular ('The team **is** happy').\n- **Past Participles**: AmE often uses `gotten` as the past participle of 'get', while BrE uses `got`.",
    examples: [
      "The new **color** scheme (AmE) / **colour** scheme (BrE) is ready.",
      "Our company **is** (AmE) / **are** (BrE) hiring.",
      "We haven't **gotten** (AmE) / **got** (BrE) the API key yet.",
    ],
    commonMistakes: [
      {
        incorrect: "The team are happy with the result. (In AmE)",
        correct: "The team is happy with the result. (In AmE)",
        explanation:
          "In American English, collective nouns like 'team', 'company', or 'government' are treated as singular entities and take a singular verb.",
      },
      {
        incorrect: "I haven't got the files yet. (Less common in AmE)",
        correct: "I haven't gotten the files yet. (More common in AmE)",
        explanation:
          "'Gotten' is the standard past participle of 'get' in American English in many contexts, whereas 'got' is standard in British English.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "In American English, you would say: 'The team ___ happy'.",
      options: ["is", "are", "be"],
      answer: "is",
    },
  },
  vocabulary: [
    {
      item: "Holiday (BrE) vs. Vacation (AmE)",
      explanation: "Time off from work.",
      example: "I'm taking a two-week holiday/vacation in August.",
    },
    {
      item: "CV (BrE) vs. Résumé (AmE)",
      explanation:
        "A document detailing your work experience and qualifications.",
      example: "Please send me your CV/résumé.",
    },
    {
      item: "Full stop (BrE) vs. Period (AmE)",
      explanation: "The punctuation mark at the end of a sentence.",
      example: "End the sentence with a full stop/period.",
    },
    {
      item: "To table (BrE vs. AmE)",
      explanation:
        "A 'false friend'. In BrE, it means to discuss something now. In AmE, it means to postpone a discussion.",
      example:
        "BrE: 'Let's table this discussion.' (Discuss now) vs. AmE: 'Let's table this discussion.' (Discuss later)",
    },
    {
      item: "Scheme (BrE vs. AmE)",
      explanation:
        "In BrE, 'scheme' is a neutral word for a plan. In AmE, it often has a negative connotation of a plot or conspiracy.",
      example: "We have a new training scheme (BrE) / program (AmE).",
    },
    {
      item: "Could you repeat that expression?",
      explanation:
        "Pide que repitan una palabra o frase que podría ser específica de una región.",
      example:
        "A: 'Let's table this.' B: 'I'm not familiar with that expression. Could you repeat it?'",
    },
    {
      item: "Could you spell 'résumé'?",
      explanation:
        "Pide que deletreen una palabra con una ortografía regional.",
      example: "We call it a CV. Could you spell 'résumé' for me?",
    },
    {
      item: "What does 'to table something' mean in American English?",
      explanation:
        "Pide una aclaración específica del significado en una variante del inglés.",
      example:
        "My British manager said 'let's table this', but my American colleague seemed confused. What does it mean in American English?",
    },
  ],
  scenario:
    "You receive a project update from a UK-based manager. Adapt the key points into a brief for your US-based team. Original: 'We'll table a discussion on the new colour scheme for the app this autumn, after our holidays.'",
  speaking:
    "Present the project's Q3 timeline. First, use the British format ('The twenty-fifth of July'). Then, present it in the American format ('July twenty-fifth').",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "fill in (BrE) / fill out (AmE)",
      explanation:
        "To complete a form. Both are understood, but 'fill out' is more common in AmE.",
      example: "Please fill in/out this bug report form.",
    },
  ],
  compoundWords: [
    {
      item: "Post code (BrE) vs. Zip code (AmE)",
      explanation:
        "A series of letters or digits appended to a postal address to sort mail.",
      example: "What's the company's post code/zip code?",
    },
  ],
    didYouKnow: "The 'false friend' between British 'to table' (discuss now) and American 'to table' (postpone) has caused real confusion in international business meetings. If you are in a mixed group, it's always safer to be explicit: 'Shall we discuss this now?' or 'Shall we postpone this discussion?' American English (US) John, Project Manager from New York https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m21_l01_accent_us.mp3 Okay team, let's table this conversation until next week. I'll be on vacation, so please fill out the project update form before you leave.",
};
