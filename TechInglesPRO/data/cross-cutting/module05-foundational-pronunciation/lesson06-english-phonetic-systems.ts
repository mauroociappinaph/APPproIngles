import { Lesson } from "../../../types"

export const lesson06: Lesson = {
  title: "English Phonetic Systems: Vowels & Consonants",
  grammar: {
    title: "Complete English Sound Inventory for Technical Communication",
    explanation:
      "**Master the complete English phonetic system for clear technical communication.**\n\n" +
      "**THE VOWEL SYSTEM (20 vowel sounds):**\n\n" +
      "**Short Vowels (6):**\n" +
      "• /ɪ/ 'sit' - 'bit', 'kit', 'system', 'script'\n" +
      "• /ə/ 'about' - 'data', 'system', 'function'\n" +
      "• /ʌ/ 'cup' - 'run', 'bug', 'debug'\n" +
      "• /æ/ 'cat' - 'app', 'application', 'cache'\n" +
      "• /ɒ/ 'hot' - 'box', 'log', 'blog'\n" +
      "• /ʊ/ 'put' - 'push', 'pull', 'loop'\n\n" +
      "**Long Vowels (5):**\n" +
      "• /i:/ 'see' - 'machine', 'IDE', 'API'\n" +
      "• /ɑ:/ 'car' - 'start', 'bar', 'chart'\n" +
      "• /ɔ:/ 'door' - 'core', 'code', 'board'\n" +
      "• /u:/ 'too' - 'user', 'route', 'group'\n" +
      "• /ɜ:/ 'turn' - 'word', 'network', 'framework'\n\n" +
      "**Diphthongs (9):**\n" +
      "• /eɪ/ 'day' - 'save', 'make', 'update'\n" +
      "• /aɪ/ 'my' - 'type', 'file', 'library'\n" +
      "• /ɔɪ/ 'boy' - 'destroy', 'deploy', 'noise'\n" +
      "• /əʊ/ 'go' - 'load', 'compile', 'focus'\n" +
      "• /aʊ/ 'now' - 'power', 'down', 'cloud'\n" +
      "• /ɪə/ 'here' - 'clear', 'severe', 'password'\n" +
      "• /eə/ 'there' - 'care', 'share', 'database'\n" +
      "• /ʊə/ 'sure' - 'secure', 'assure', 'endure'\n" +
      "• /tʃ/ 'cheat' - 'patch', 'batch', 'scratch'\n\n" +
      "**KEY CONSOMNANT PATTERNS IN TECHNICAL ENGLISH:**\n" +
      "• Initial clusters: 'script', 'sprint', 'stress', 'strong'\n" +
      "• Final clusters: 'asked', 'fixed', 'built', 'scalable'\n" +
      "• Voiced vs voiceless: 'code/d' vs 'coat/t', 'version/z' vs 'function/ʃ'\n" +
      "• Assimilation: 'submit' → 'submid', 'next task' → 'nek' task'",

    usage:
      "**Technical Pronunciation Application:** Understanding these systems helps communicate complex terms clearly. Common issues: 'data' pronounced as 'day-ta' vs correct 'dah-ta', 'route' as 'root' vs 'rowt', 'process' as 'pro-cess' vs 'prah-cess'.",

    examples: [
      // Technology terms with problematic vowels
      "**Vowel Intensive Terms**: 'Application' (/æplɪˈkeɪʃən/), 'communication' (/kəmjuːnɪˈkeɪʃən/), 'implementation' (/ˌɪmplɪmɛnˈteɪʃən/)",
      "**Consonant Clusters**: 'Extra/extra', 'script/script', 'strength/length', 'collapsed/collapsed'",
      "**Assimilation Examples**: 'submit button' → 'submid button', 'next sprint' → 'nek' sprint",

      // Technical phrases with sound challenges
      "**Database**: 'database schema' - focus on /ə/ not /aɪ/",
      "**Framework**: 'framework structure' - /eɪ/ not /ɛ/",
      "**Security**: 'security breach' - /jʊˈrɪti/ not /ʃʊr-/",
      "**Deployment**: 'continuous deployment' - /ɪ/ in 'continuous' not /aɪ/",
    ],

    commonMistakes: [
      {
        incorrect: "Application (ap-pli-CAY-tion)",
        correct: "Application (/æplɪˈkeɪʃən/)",
        explanation:
          "American English often reduces vowels in multisyllabic words. Focus on schwa /ə/ in middle syllables.",
      },
      {
        incorrect: "Data (DAY-ta)",
        correct: "Data (DAH-ta with /æ/)",
        explanation:
          "Technical term 'data' uses /æ/ like 'cat', not diphthong /eɪ/.",
      },
      {
        incorrect: "Route (root)",
        correct: "Route (rowt with /aʊ/)",
        explanation: "Network term 'route' rhymes with 'out', not 'root'.",
      },
      {
        incorrect: "Process (PRO-cess)",
        correct: "Process (PRAH-cess with /ɑ:/)",
        explanation:
          "Business term uses 'lot' /ɑ:/ not 'yes' /ɛ/ in first syllable.",
      },
      {
        incorrect: "Function (FUN-ction)",
        correct: "Function (FUNCK-tion with /ʃ/)",
        explanation: "Technical term uses 'ship' /ʃ/ not 'tion' /ʃən/.",
      },
    ],

    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "Transcribe the technical term 'application' using phonetic symbols.",
      options: ["/æplɪˈkeɪʃən/", "/əˈplɪkeɪʃən/", "/eɪplɪˈkæʃən/"],
      answer: "/æplɪˈkeɪʃən/",
    },
  },

  vocabulary: [
    {
      item: "vowel",
      explanation:
        "A speech sound made without significant constriction of the vocal tract",
      example: "The word 'machine' has three vowels: a-i-e",
      pronunciation: "/ˈvaʊəl/",
    },
    {
      item: "consonant",
      explanation:
        "A speech sound made with significant constriction of the vocal tract",
      example: "B, C, D, F, G are plosive consonants",
      pronunciation: "/ˈkɒnsənənt/",
    },
    {
      item: "phoneme",
      explanation:
        "Any of the perceptually distinct units of sound in a specified language",
      example: "English has about 44 phonemes: 20 vowels and 24 consonants",
      pronunciation: "/ˈfəʊniːm/",
    },
    {
      item: "diphthong",
      explanation:
        "A sound formed by the combination of two vowels in a single syllable",
      example: "'Cloud' contains the diphthong /aʊ/",
      pronunciation: "/ˈdɪfθɒŋ/",
    },
    {
      item: "schwa",
      explanation: "The most common vowel sound in English, represented as /ə/",
      example: "The 'a' in 'about' is pronounced as a schwa",
      pronunciation: "/ˈʃwɑː/",
    },
    {
      item: "assimilation",
      explanation: "When a sound changes to become similar to a nearby sound",
      example: "In 'submit button', /t/ becomes /d/ before voiced /b/",
      pronunciation: "/əˌsɪmɪˈleɪʃən/",
    },
  ],

  scenario:
    "You need to explain technical concepts clearly in international meetings. Master the English sound system to ensure your terms are understood by non-native speakers.",

  speaking:
    "Read these technical terms aloud, focusing on correct vowel and consonant pronunciation: API (A-P-I), cache (cash), route (rowt), process (prah-cess), function (funk-tion).",

  speakingPracticeMode: "conversation",

  pronunciationClinic: {
    title: "Technical Term Pronunciation Guide",
    explanation:
      "These challenging terms require special attention to vowel/consonant accuracy.",
    examples: [
      {
        term: "consonant",
        phonetic: "/ˈkɒnsənənt/",
        tip: "Contains schwa /ə/, not short /ɒ/ + /ənt/. Focus on clear /n/ sounds.",
      },
      {
        term: "diphthong",
        phonetic: "/ˈdɪfθɒŋ/",
        tip: "Both syllables stressed. 'Th' as /θ/, not /ð/.",
      },
      {
        term: "assimilation",
        phonetic: "/əˌsɪmɪˈleɪʃən/",
        tip: "Three syllables. Stress on third syllable. Schwa in first syllable.",
      },
      {
        term: "implementation",
        phonetic: "/ˌɪmplɪmɛnˈteɪʃən/",
        tip: "Five syllables. Stress on fourth. Multiple schwas in unstressed positions.",
      },
    ],
  },

  phrasalVerbs: [
    {
      item: "sound out",
      explanation: "Pronunciar algo letra por letra o analizando los sonidos.",
      example: "Can you sound out this technical term for me?",
      pronunciation: "/saʊnd aʊt/",
    },
    {
      item: "break down",
      explanation:
        "Analizar o dividir en componentes más pequeños (como fonemas en una palabra).",
      example:
        "Let's break down the pronunciation of 'implementation' phonetically.",
      pronunciation: "/breɪk daʊn/",
    },
    {
      item: "pick up",
      explanation: "Aprender o adquirir sonidos o patrones de habla.",
      example: "You'll pick up the English accent through regular practice.",
      pronunciation: "/pɪk ʌp/",
    },
    {
      item: "get across",
      explanation:
        "Comunicar o transmitir un mensaje claramente mediante la pronunciación correcta.",
      example:
        "With clear pronunciation, your ideas will get across better in meetings.",
      pronunciation: "/ɡɛt əˈkrɒs/",
    },
  ],

  compoundWords: [
    {
      item: "sound system",
      explanation: "El conjunto completo de sonidos en un idioma específico.",
      example:
        "The English sound system is quite complex with its many vowels.",
      pronunciation: "/saʊnd ˈsɪstəm/",
    },
    {
      item: "phonetic script",
      explanation:
        "Un sistema de escritura que representa los sonidos del habla.",
      example:
        "The International Phonetic Alphabet is a useful phonetic script for pronunciation practice.",
      pronunciation: "/fəˈnɛtɪk skrɪpt/",
    },
    {
      item: "accent reduction",
      explanation:
        "El proceso de minimizar las características específicas de acento para mejorar la inteligibilidad.",
      example:
        "Many professionals take accent reduction courses for better communication.",
      pronunciation: "/ˈæksənt rɪˈdʌkʃən/",
    },
    {
      item: "speech pattern",
      explanation:
        "Los hábitos característicos de pronunciación y entonación de un hablante.",
      example:
        "Different regions have unique speech patterns in English pronunciation.",
      pronunciation: "/spiːtʃ ˈpætərn/",
    },
};
  ],

  didYouKnow:
    "English has one of the most complex vowel systems among world languages with 12 pure vowels and 8 diphthongs (20 total). This complexity explains why many non-native speakers struggle with words like 'machine' vs 'machine', or 'route' vs 'root'. In technical fields, precise pronunciation can prevent misunderstandings in critical communications like deployment instructions or system configurations. Phonetic Clarification Chunks Could you repeat the pronunciation? When you didn't catch a technical term correctly.",
}
