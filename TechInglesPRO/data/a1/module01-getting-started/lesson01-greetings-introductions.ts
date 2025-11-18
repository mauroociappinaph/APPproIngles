import { Lesson } from "../../../types"

export const lesson01: Lesson = {
  title: "Personal Introduction in IT",
  difficulty: "Beginner",
  grammar: {
    title: "Simple Present: Verb 'to be'",
    explanation:
      "The verb 'to be' (am/is/are) is fundamental. It's used to state your identity, nationality, and professional role.",
    usage:
      "In a tech environment, you use this constantly: introducing yourself in a daily stand-up, stating your role on a new project, or identifying who is responsible for a task.",
    rules: [
      { from: "I", to: "am" },
      { from: "You/We/They", to: "are" },
      { from: "He/She/It", to: "is" },
    ],
    examples: [
      "I **am** a software developer.",
      "She **is** the new designer.",
      "We **are** from the same country.",
    ],
    commonMistakes: [
      {
        incorrect: "I is a developer.",
        correct: "I am a developer.",
        explanation:
          "The verb 'to be' changes for 'I'. Always use 'am' with 'I'.",
      },
      {
        incorrect: "They is from the same team.",
        correct: "They are from the same team.",
        explanation: "For plural subjects like 'they' or 'we', use 'are'.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "She ___ the new project manager.",
      options: ["am", "is", "are"],
      answer: "is",
    },
  },
  vocabulary: [
    {
      item: "name",
      explanation: "Tu nombre de pila.",
      example: "My name is Alex.",
      pronunciation: "/neɪm/",
    },
    {
      item: "nationality",
      explanation: "El país del que eres ciudadano.",
      example: "My nationality is Spanish.",
      pronunciation: "/ˌnæʃəˈnælɪti/",
    },
    {
      item: "job / job title",
      explanation: "El nombre de tu puesto o rol profesional.",
      example: "My job is 'Software Engineer'.",
      pronunciation: "/dʒɒb ˈtaɪtl/",
    },
    {
      item: "developer",
      explanation: "Una persona que crea software. Sinónimo de 'engineer'.",
      example: "He is a frontend developer.",
      pronunciation: "/dɪˈvɛləpər/",
    },
    {
      item: "designer",
      explanation:
        "Una persona que diseña la apariencia o la experiencia de un producto.",
      example: "She is a UX/UI designer.",
      pronunciation: "/dɪˈzaɪnər/",
    },
    {
      item: "project manager",
      explanation:
        "La persona responsable de planificar y supervisar la ejecución de un proyecto.",
      example: "The project manager organizes the sprints.",
      pronunciation: "/ˈprɒdʒɛkt ˈmænɪdʒər/",
    },
    {
      item: "data scientist",
      explanation:
        "Un experto que analiza datos para extraer conocimiento e insights.",
      example: "Our data scientist is building a prediction model.",
      pronunciation: "/ˈdeɪtə ˈsaɪəntɪst/",
    },
    {
      item: "Could you repeat that?",
      explanation:
        "Pide a alguien que diga algo de nuevo, útil si no escuchaste un nombre o un puesto.",
      example:
        "A: 'My job is a scrum master.' B: 'Sorry, could you repeat that?'",
    },
    {
      item: "Could you spell that?",
      explanation:
        "Pide a alguien que deletree una palabra, útil para nombres o términos técnicos.",
      example: "A: 'My name is Wojciech.' B: 'Could you spell that?'",
    },
    {
      item: "What does [term] mean?",
      explanation:
        "Pide la definición de una palabra o frase que no entiendes.",
      example: "What does 'scrum master' mean?",
    },
  ],
  scenario:
    "Presentarte en diversas situaciones profesionales: una entrevista de trabajo, un evento de networking o tu primer día en un nuevo equipo.",
  speaking:
    "Role-play: You are at a tech networking event. Introduce yourself to a stranger. Say your name, your job, and your nationality.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "log in",
      explanation:
        "Acceder a un sistema con tus credenciales (usuario/contraseña).",
      example: "I need to log in to my email.",
      pronunciation: "/lɒɡ ɪn/",
    },
    {
      item: "sign up",
      explanation: "Crear una cuenta nueva en un servicio o plataforma.",
      example: "You have to sign up before using the app.",
      pronunciation: "/saɪn ʌp/",
    },
  ],
  compoundWords: [
    {
      item: "workspace",
      explanation: "Tu área de trabajo, física o digital.",
      example: "My digital workspace is very organized.",
      pronunciation: "/ˈwɜːkspeɪs/",
    },
    {
      item: "database",
      explanation: "Un sistema organizado para almacenar y gestionar datos.",
      example: "User data is stored in the database.",
      pronunciation: "/ˈdeɪtəbeɪs/",
    },
  ],
  didYouKnow:
    "In Git, the version control system, you configure your name and email. This information is attached to every 'commit' (change) you make. It's your professional signature on the code, visible to the entire team and the project's history.",
  readingActivity: {
    title: "Reading: Company Bio",
    text: "Meet our new team members! \n\nAlex is a developer. His job is to build our new mobile app. He is from Germany. \n\nMaria is our new designer. Her nationality is Italian. She is responsible for the user interface. \n\nWelcome, Alex and Maria!",
    comprehensionQuestions: [
      {
        question: "Where is Maria from?",
        answer: "Her nationality is Italian.",
      },
    ],
  },
  listeningActivity: {
    title: "Listening: At a Networking Event",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_listening.mp3",
    transcript:
      "Hi, my name is Ben. I'm a UX designer. I'm originally from Canada. What about you?",
    comprehensionQuestions: [
      { question: "What is the speaker's name?", answer: "His name is Ben." },
      { question: "What is his job?", answer: "He is a UX designer." },
    ],
  },
  pronunciationClinic: {
    title: "Pronunciation Clinic: Sounding Natural in Introductions",
    explanation:
      "Mastering key words is the first step. The next is learning how they connect smoothly in natural speech. Let's focus on common challenges in both words and phrases.",
    examples: [
      {
        term: "name",
        phonetic: "/neɪm/",
        tip: "Challenge: Avoid a short 'a' sound. The 'a' is a long 'ay' sound, like in 'say' or 'day'. The final 'e' is silent.",
      },
      {
        term: "de-vel-op-er",
        phonetic: "/dɪˈvɛləpər/",
        tip: "Challenge: Word stress. The emphasis is on the second syllable: 'de-VEL-op-er'. The first 'e' is a weak 'uh' sound (schwa): /dɪ/.",
      },
      {
        term: "de-sign-er",
        phonetic: "/dɪˈzaɪnər/",
        tip: "Challenge: The 's' sound. It's pronounced like a 'z'. Stress the second syllable: 'de-ZIGN-er'.",
      },
      {
        term: "na-tion-al-i-ty",
        phonetic: "/ˌnæʃəˈnælɪti/",
        tip: "Challenge: Main and secondary stress. This long word has its main stress on 'NAL'. A secondary stress is on the first syllable 'na'. Practice the rhythm: na-tion-AL-i-ty.",
      },
      {
        term: "Phrase: 'My name is...'",
        phonetic: "/maɪ neɪ mɪz/",
        tip: "Connected Speech: Notice how 'name' and 'is' link together. The final 'm' of 'name' connects to the 'i' of 'is', sounding like 'nay-miz'.",
      },
      {
        term: "Phrase: 'I'm a developer.'",
        phonetic: "/aɪ mə dɪˈvɛləpər/",
        tip: "Connected Speech: 'I'm' and 'a' often blend into 'I'm-a' (/aɪ mə/). This is a very common and natural-sounding connection.",
      },
    ],
  },
  globalAccentLab: [
    {
      accent: "American English (California)",
      speakerBio: "Emily, Product Manager from San Francisco",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_accent_us.mp3",
      transcript:
        "Hey, nice to meet you. I'm Emily. I'm a PM here. So, what do you do?",
    },
    {
      accent: "British English (London)",
      speakerBio: "James, Developer from London",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_accent_uk.mp3",
      transcript:
        "Alright? My name's James. I'm a junior developer here. It's my first day, actually.",
    },
    {
      accent: "German English (Berlin)",
      speakerBio: "Lars, Backend Engineer from Berlin",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_accent_de.mp3",
      transcript:
        "Hello. My name is Lars. I am a backend engineer. My nationality is German.",
    },
  ],
  functionalChunks: {
    title: "Functional Chunks: Greetings & Farewells",
    chunks: [
      { chunk: "Hello / Hi", usage: "To start a conversation." },
      {
        chunk: "Good morning / afternoon / evening",
        usage: "A more formal way to greet someone.",
      },
      {
        chunk: "Nice to meet you.",
        usage: "Used when you meet someone for the first time.",
      },
      {
        chunk: "How are you?",
        usage: "A common way to ask about someone's well-being.",
      },
      { chunk: "Goodbye / Bye", usage: "To end a conversation." },
      {
        chunk: "See you later / See you soon.",
        usage: "An informal way to say goodbye.",
      },
    ],
  },
}
