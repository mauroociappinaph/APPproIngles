import { createLessonTemplate } from "../../../../../schemas/lesson-builder"

// Estandarización completa de Lesson 01: Greetings and Introductions in IT
export const lesson01 = createLessonTemplate(
  "a1",
  "module01-getting-started",
  "lesson01-standardized",
)
  .setTitle("Greetings and Introductions in IT")
  .setDifficulty("Beginner")
  .setObjective(
    "Master essential workplace greetings and professional introductions in technical environments, understanding cultural contexts and appropriate communication styles for IT teams",
  )
  .addVocabulary([
    {
      item: "greeting",
      explanation: "A form of polite recognition when meeting someone.",
      example:
        "A friendly greeting can set a positive tone for the conversation.",
      pronunciation: "/ˈɡriːtɪŋ/",
    },
    {
      item: "introduction",
      explanation:
        "The act of formally presenting someone to others or oneself.",
      example: "My name is Alex, I'm the new frontend developer.",
      pronunciation: "/ˌɪntrəˈdʌkʃən/",
    },
    {
      item: "position",
      explanation: "A person's job title or role in an organization.",
      example: "I'm a senior software engineer at our company.",
      pronunciation: "/pəˈzɪʃən/",
    },
    {
      item: "team",
      explanation: "A group of people working together on a project.",
      example: "Our development team consists of 15 members.",
      pronunciation: "/tiːm/",
    },
    {
      item: "department",
      explanation: "A specialized area or division within a company.",
      example: "I work in the Research and Development department.",
      pronunciation: "/dɪˈpɑːrtmənt/",
    },
    {
      item: "meeting",
      explanation: "A gathering where people discuss work-related topics.",
      example: "We have our weekly team meeting every Monday morning.",
      pronunciation: "/ˈmiːtɪŋ/",
    },
  ])
  .addPhrasalVerbs([
    {
      item: "look forward to",
      explanation: "To anticipate with pleasure or excitement.",
      example: "I'm looking forward to working with the team.",
      pronunciation: "/lʊk ˈfɔːrwərd tu/",
    },
    {
      item: "get to know",
      explanation: "To become familiar with someone or something.",
      example: "It was nice getting to know you during lunch.",
      pronunciation: "/ɡɛt tu noʊ/",
    },
    {
      item: "reach out",
      explanation: "To contact someone, usually for help or information.",
      example: "Don't hesitate to reach out if you need any assistance.",
      pronunciation: "/riːtʃ aʊt/",
    },
    {
      item: "come across",
      explanation: "To make an impression or be perceived in a certain way.",
      example: "I hope I don't come across as too quiet on my first day.",
      pronunciation: "/kʌm əˈkrɔːs/",
    },
  ])
  .addCompoundWords([
    {
      item: "first day",
      explanation: "The initial day of starting a new job or experience.",
      example:
        "On my first day, I spent two hours setting up my development environment.",
      pronunciation: "/fɜːrst deɪ/",
    },
    {
      item: "team member",
      explanation: "An individual who is part of a work team.",
      example:
        "As a new team member, I'm excited to contribute to our projects.",
      pronunciation: "/tiːm ˈmɛmbər/",
    },
  ])
  .setGrammar({
    title: "Present Simple for Routines and Facts",
    explanation: `**Present Simple Formation:** Subject + Verb (base form/add -s for he/she/it)

**Statements:** I work here. / She works here.
**Questions:** Do you work here? / Does she work here?
**Negatives:** I don't work here. / She doesn't work here.

**Usage in IT:** Present Simple describes daily routines, job responsibilities, company facts, and permanent situations. Essential for introductions because it describes what you "do" in your role.`,
    usage: `In professional introductions, Present Simple establishes credibility by describing your current role, responsibilities, and company facts clearly and confidently. Questions help gather essential information about colleagues and company structure.`,
    rules: [
      {
        from: "Present Simple (Third Person)",
        to: "Add -s/es: he work-s, she like-s, it change-s",
      },
      {
        from: "Questions",
        to: "Do/Does + Subject + Verb: Do you work here? Does he code?",
      },
      {
        from: "Negatives",
        to: "Don't/Doesn't + Verb: I don't code. / She doesn't design.",
      },
    ],
    examples: [
      "**Statements:** I develop software. / Our team uses React. / She manages projects.",
      "**Questions:** Do you code in Python? / Does the team use Agile? / What do you develop?",
      "**IT Context:** I work on the backend. / Our company develops mobile apps. / He leads the QA team.",
      "**Introductions:** Hi, I'm Maria. I work as a UX designer. My team develops web applications.",
    ],
    commonMistakes: [
      {
        incorrect: "I working here.",
        correct: "I work here. / I'm working here.",
        explanation:
          "Present Simple vs Present Continuous: Use Simple for general facts, Continuous for current actions.",
      },
      {
        incorrect: "Does he works?",
        correct: "Does he work?",
        explanation: "Don't add -s to the verb after Does/Do in questions.",
      },
      {
        incorrect: "She don't like Python.",
        correct: "She doesn't like Python.",
        explanation: "Third person singular uses doesn't (not don't).",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "Our development team ___ modern web technologies.",
      options: ["use", "uses", "using"],
      answer: "uses",
    },
  })
  .setDidYouKnow(
    "According to LinkedIn data, 85% of professionals make strong first impressions within the first 30 seconds of meeting someone new. A confident introduction combining genuine warmth, professional competence, and situational awareness through Present Simple can help you stand out in technical interviews and networking events!",
  )
  .setFunctionalChunks({
    title: "Professional Introduction Phrases",
    chunks: [
      {
        chunk: "Hi, I'm [Name], [position/role]",
        usage: "Standard self-introduction in professional settings.",
      },
      {
        chunk: "Nice to meet you",
        usage: "Polite response when being introduced.",
      },
      {
        chunk: "What do you do here?",
        usage: "Asking about someone's role after introduction.",
      },
      {
        chunk: "I'm looking forward to...",
        usage: "Expressing positive anticipation about future collaboration.",
      },
      {
        chunk: "Please call me [first name]",
        usage: "Setting preferred name in international teams.",
      },
    ],
  })
  .setScenario(
    "You're starting your first day at a new tech company. Meet 5 colleagues from different departments, introduce yourself appropriately, and practice gathering information about their roles and the company structure. Focus on using Present Simple naturally and responding to WH-questions about your background.",
  )
  .setSpeaking(
    "Hi everyone! My name is Alex. I'm the new full-stack developer joining the team today. I work with React and Node.js, and I'm really excited to contribute to our innovative projects. What do you work on here?",
    "conversation",
  )
  .setReadingActivity({
    title: "Reading: Company Welcome Email",
    text: `**Subject: Welcome to TechCorp, Alex!**

Dear Alex,

Welcome to TechCorp! We're thrilled to have you join our growing team of innovators.

**Your first week:**
Monday: Meet your direct supervisor at 10 AM in Conference Room A
Tuesday: Complete mandatory security training (2 hours)
Wednesday: Team stand-up meeting at 9:30 AM
Thursday: One-on-one with HR at 3 PM
Friday: Join the company all-hands meeting (virtual)

**Your workspace:**
- Your desk is in the open office area, row 3, seat 7
- Your laptop arrives Tuesday morning
- Access badges are at the front desk

**Key contacts:**
- Sarah Johnson (Team Lead) - sarah@techcorp.com
- Mike Chen (HR) - mike@techcorp.com
- IT Support - helpdesk@techcorp.com

If you have any questions, don't hesitate to reach out to your team members. We're all here to help you get started!

Best regards,
The TechCorp Team`,
    comprehensionQuestions: [
      {
        question: "Where is Alex's desk located?",
        answer: "In the open office area, row 3, seat 7.",
      },
      {
        question: "When does the team stand-up meeting happen?",
        answer: "Wednesday at 9:30 AM.",
      },
      {
        question: "Who should Alex contact for HR questions?",
        answer: "Mike Chen (mike@techcorp.com).",
      },
    ],
  })
  .setListeningActivity({
    title: "Listening: A Quick Question",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_listening.mp3",
    transcript:
      "Michael: Hi! You must be Alex, our new developer. I'm Michael from the design team.\n\nAlex: Hi Michael! Yes, that's me. Nice to meet you. What do you work on?\n\nMichael: I design user interfaces and create mockups. Our team works closely with the developers. Where are you from originally?\n\nAlex: I'm from Vancouver, Canada. I moved here for this opportunity. It looks like a great company. What do you like most about working here?\n\nMichael: The people are amazing, and we get to work on cutting-edge projects. The culture encourages learning. You'll like it here. Let me introduce you to our team lead.",
    comprehensionQuestions: [
      {
        question: "What is Michael's role?",
        answer: "He designs user interfaces and creates mockups.",
      },
      {
        question: "Where is Alex originally from?",
        answer: "Vancouver, Canada.",
      },
      {
        question: "Who does Alex want to meet next?",
        answer: "The team lead.",
      },
    ],
  })
  .setPronunciationClinic({
    title: "Pronunciation Clinic: Rising Intonation",
    explanation:
      "Professional introductions require clear, confident pronunciation. Stress typically falls on key information like your name, position, and company. Practice the rhythm to sound natural and approachable.",
    examples: [
      {
        term: "I'm A-lex, front-end DE-ve-loper",
        phonetic: "/aɪm ˈæləks, ˈfrʌnt ɛnd ˈdɛvəloʊpər/",
        tip: "Stress your name clearly. Use compound stress on job titles for clarity.",
      },
      {
        term: "Nice to MEET you",
        phonetic: "/naɪs tu ˈmiːt ju/",
        tip: "Emphasize 'meet' to show genuine warmth. Don't stress 'nice' too much.",
      },
      {
        term: "I WORK with Re-act",
        phonetic: "/aɪ wɜːrk wɪð ˈriːækt/",
        tip: "Stress 'work' and technology names. Say 'React' with British 'a' sound.",
      },
      {
        term: "WHAT do you DO?",
        phonetic: "/wɒt duː juː ˈduː/",
        tip: "WH-words get initial stress. The main verb 'do' is reduced.",
      },
    ],
  })
  .setGlobalAccentLab([
    {
      accent: "American English (Silicon Valley)",
      speakerBio: "Jamie Chen, Senior Engineer from Palo Alto",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_accent_us_sv.mp3",
      transcript:
        "Hey Alex! Welcome to the team! I work on the backend systems. We use Python and Go. Where are you from? What tech stack do you know? I bet we can learn a lot from each other.",
    },
    {
      accent: "British English (London)",
      speakerBio: "Emma Thompson, Product Manager from London",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_accent_uk_lon.mp3",
      transcript:
        "Hello Alex! Lovely to meet you. I'm Emma from product. We work on mobile apps here. What about you? What's your background? I'm sure you'll fit right in.",
    },
    {
      accent: "Australian English (Sydney)",
      speakerBio: "Todd Mitchell, DevOps Engineer from Sydney",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_accent_au_syd.mp3",
      transcript:
        "G'day Alex! Great to have you here. I handle the devops side of things. We use AWS mostly. What's your experience? Any questions? I'm here to help mate.",
    },
  ])
  .build()
