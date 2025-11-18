import { Lesson } from "../../../types"

export const lesson02: Lesson = {
  title: "Personal Information",
  difficulty: "Beginner",
  grammar: {
    title: "Personal & Possessive Pronouns",
    explanation:
      "Personal pronouns (I, you, he) replace nouns. Possessive pronouns (my, your, his) show ownership or relationship.",
    usage:
      "Use these to talk about yourself, your team, and your projects. For example: '**He** is our designer. **His** mockups are ready.'",
    rules: [
      { from: "I", to: "my" },
      { from: "You", to: "your" },
      { from: "He", to: "his" },
      { from: "She", to: "her" },
      { from: "It", to: "its" },
      { from: "We", to: "our" },
      { from: "They", to: "their" },
    ],
    examples: [
      "**I** am a developer. **My** company is growing.",
      "**She** is the designer. **Her** project is very interesting.",
      "**They** are the QA team. **Their** work is important.",
    ],
    commonMistakes: [
      {
        incorrect: "Me company is growing.",
        correct: "My company is growing.",
        explanation: "To show possession for 'I', always use 'my'.",
      },
      {
        incorrect: "They work is important.",
        correct: "Their work is important.",
        explanation:
          "'They' is a personal pronoun. To show that something belongs to 'them', use the possessive pronoun 'their'.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "___ is the designer. Her project is very interesting.",
      options: ["She", "Her", "Hers"],
      answer: "She",
    },
  },
  vocabulary: [
    {
      item: "company",
      explanation: "La organización para la que trabajas.",
      example: "I work for a tech company.",
      pronunciation: "/ˈkʌmpəni/",
    },
    {
      item: "position",
      explanation: "Tu rol o puesto en la empresa. Similar a 'job title'.",
      example: "My position is backend developer.",
      pronunciation: "/pəˈzɪʃən/",
    },
    {
      item: "team",
      explanation: "El grupo de personas con las que trabajas.",
      example: "Our team has five members.",
      pronunciation: "/tiːm/",
    },
    {
      item: "project",
      explanation: "Una iniciativa de trabajo con un objetivo específico.",
      example: "We are starting a new project next month.",
      pronunciation: "/ˈprɒdʒɛkt/",
    },
    {
      item: "email address",
      explanation: "Tu dirección de correo electrónico.",
      example: "My email address is example@company.com.",
      pronunciation: "/ˈiːmeɪl əˈdres/",
    },
    {
      item: "department",
      explanation:
        "Una división de una organización, como 'Engineering' o 'Marketing'.",
      example: "I work in the Engineering department.",
      pronunciation: "/dɪˈpɑːrtmənt/",
    },
    {
      item: "Could you repeat that, please?",
      explanation:
        "Pide que repitan información que no escuchaste, como el nombre de una empresa.",
      example:
        "A: 'I work for Atlassian.' B: 'Sorry, could you repeat that, please?'",
    },
    {
      item: "Could you spell that?",
      explanation: "Pide que deletreen el nombre de una empresa o proyecto.",
      example:
        "A: 'The project is called 'Odyssey'.' B: 'Could you spell that?'",
    },
    {
      item: "What does 'department' mean?",
      explanation: "Pide una aclaración sobre un término del entorno laboral.",
      example: "What is the difference between a 'department' and a 'team'?",
    },
  ],
  scenario: "Completar tu perfil en la intranet de la empresa.",
  speaking:
    "My name is Maria, my position is QA Engineer, and my team is working on the new mobile app project.",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [
    {
      item: "fill out",
      explanation: "Completar un formulario con información.",
      example: "Please fill out this form with your details.",
      pronunciation: "/fɪl aʊt/",
    },
    {
      item: "write down",
      explanation: "Escribir algo en papel o en un documento.",
      example: "Let me write down your phone number.",
      pronunciation: "/raɪt daʊn/",
    },
  ],
  compoundWords: [],
  didYouKnow:
    "In computing, your 'personal information' is often stored as key-value pairs in a database or a configuration file (e.g., `name: 'Maria'`, `position: 'QA Engineer'`). This structured data is fundamental to how applications manage user profiles.",
  readingActivity: {
    title: "Reading: An Internal Profile",
    text: "Subject: Welcome to the Team!\n\nHello everyone,\n\nPlease welcome Maria and John to our company!\n\nMaria is our new QA Engineer. Her position is in the Engineering department. She is on the 'Phoenix' project.\n\nJohn is a developer on the same project. His team is also Maria's team. Their manager is Sarah.\n\nWe are excited to have them on our team. Their experience will be a great addition.",
    comprehensionQuestions: [
      { question: "Who is their manager?", answer: "Their manager is Sarah." },
    ],
  },
  listeningActivity: {
    title: "Listening: Onboarding Call",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l02_listening.mp3",
    transcript:
      "Hi Alex, welcome to the company! I'm Sarah from HR. For your profile, I just need to confirm your position and your department. You're a developer in the engineering department, right?",
    comprehensionQuestions: [
      { question: "Who is Sarah?", answer: "She is from HR." },
      {
        question: "What information does she need to confirm?",
        answer: "Alex's position and department.",
      },
    ],
  },
  pronunciationClinic: {
    title: "Pronunciation Clinic: Possessives",
    explanation:
      "Let's practice the pronunciation of possessive pronouns, which are essential for talking about your team and work.",
    examples: [
      {
        term: "my",
        phonetic: "/maɪ/",
        tip: "A clear 'eye' sound, like in 'sky'.",
      },
      {
        term: "your",
        phonetic: "/jɔːr/",
        tip: "Sounds like the word 'yore'. Be careful not to say 'you'.",
      },
      {
        term: "our",
        phonetic: "/ˈaʊər/",
        tip: "Often pronounced like 'are', especially in fast speech. 'Are team is ready.' is how it might sound.",
      },
      {
        term: "their",
        phonetic: "/ðɛər/",
        tip: "Sounds exactly like 'there' and 'they're'. The context tells you the meaning.",
      },
    ],
  },
  functionalChunks: {
    title: "Functional Chunks: Sharing Information",
    chunks: [
      {
        chunk: "Let me check.",
        usage: "Use this phrase to say you need a moment to find information.",
      },
      {
        chunk: "I'll get back to you.",
        usage: "Use this to promise you will provide an answer later.",
      },
      {
        chunk: "Just to confirm...",
        usage: "Use this to verify that the information you have is correct.",
      },
    ],
  },
  globalAccentLab: [
    {
      accent: "American English (California)",
      speakerBio: "Sarah, HR Manager from Palo Alto",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l02_accent_us.mp3",
      transcript:
        "Okay, so for your company profile, I'll need your full name, your position, and your department. What team are you on?",
    },
    {
      accent: "British English (London)",
      speakerBio: "David, IT Support from London",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l02_accent_uk.mp3",
      transcript:
        "Right, just need to fill out your details for the company records. What's your email address and which project is your team working on?",
    },
    {
      accent: "German English (Berlin)",
      speakerBio: "Klaus, Office Manager from Berlin",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l02_accent_de.mp3",
      transcript:
        "Hello, welcome. For your access card, I need your position and your department. My system needs this information.",
    },
  ],
}
