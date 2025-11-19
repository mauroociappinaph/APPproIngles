import { Lesson } from "../../../types"

export const lesson01: Lesson = {
  title: "Personal Introduction in IT",
  difficulty: "Beginner",

  // 1. GRAMMAR EXPLANATION with expanded examples and IT context
  grammar: {
    title: "Simple Present: Verb 'to be'",
    explanation: `The verb 'to be' is your most essential companion in English. Think of it as the "I am" that you use constantly in professional life. It never changes form in the present tense - no conjugations, no variations.

**Why it's crucial in IT:**
- Introductions at stand-ups, meetings, networking events
- Describing your role, responsibilities, and current projects
- Building rapport with colleagues, clients, and stakeholders
- Deploy status updates and project communications

**The ironclad rule:** You simply match the subject:
**I** → **am** | **You/We/They** → **are** | **He/She/It** → **is**

**Contractions are non-negotiable in spoken English:** Always use I'm, you're, we're, they're, he's, she's, it's in conversation - never the full forms!`,

    usage: `In IT, 'to be' carries heavy lifting. It establishes who you are professionally and what you're currently doing. Notice how it appears in almost every professional interaction:

**Written communications:** Emails, Slack messages, documentation
**Verbal exchanges:** Stand-ups, presentations, one-on-ones
**Formal situations:** Job interviews, client meetings
**Informal contexts:** Team conversations, networking

Every time you state a fact about yourself, your team, or your work that doesn't involve action, you're using 'to be'.`,

    rules: [
      { from: "I", to: "am" },
      { from: "You/We/They", to: "are" },
      { from: "He/She/It", to: "is" },
    ],

    examples: [
      "**Identity & Role:** 'I **am** a frontend developer.' / 'She **is** our new DevOps engineer.' / 'We **are** building a microservices architecture.'",
      "**Current Status:** 'The server **is** down for maintenance.' / 'You **are** working on the payment integration.' / 'They **are** in sprint planning.'",
      "**Team Composition:** 'Our team **is** distributed across three continents.' / 'I **am** the only woman in the engineering department.'",
      "**Location/Availability:** 'He **is** currently in San Francisco for the conference.' / 'We **are** available for calls between 9 AM and 5 PM EST.'",
      "**Characteristics:** 'The system **is** highly scalable.' / 'This codebase **is** well-documented.' / 'Our process **is** agile.'",
    ],

    commonMistakes: [
      {
        incorrect: "I is a developer.",
        correct: "I am a developer.",
        explanation:
          "Subject-verb agreement: 'I' takes 'am'. This is the only exception to the 'add S' rule for third person singular.",
      },
      {
        incorrect: "They is from the same team.",
        correct: "They are from the same team.",
        explanation:
          "Never use 'is' with plural subjects. 'They' acts plural and always takes 'are', even when referring to one person in modern English.",
      },
      {
        incorrect: "The team are working good.",
        correct: "The team is working well.",
        explanation:
          "Treat collective nouns as singular in American English. Use 'is', not 'are'. Also, 'good' is an adjective - the adverb form is 'well'.",
      },
      {
        incorrect: "I am interesting in your API.",
        correct: "I am interested in your API.",
        explanation:
          "'Interesting' describes things that cause interest. For people feeling interest, use 'interested'.",
      },
    ],

    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "She ___ the new product manager, and she ___ very experienced with agile methodologies.",
      options: ["is / is", "are / is", "is / are"],
      answer: "is / is",
    },
  },

  // 2. DID YOU KNOW
  didYouKnow: `In Git, your identity is permanently attached to every code change you make. When you configure Git with 'git config --global user.name "Your Name"' and 'git config --global user.email "your.email@company.com"', you're creating your professional digital signature. This information becomes part of the permanent record visible to your entire team, future maintainers, and anyone who examines the project's history. Choose carefully - it's your professional fingerprint on the codebase.

Think of it as every commit being signed: "This change was made by [Your Name] on [Date], and I stand by this work."`,

  // 3. VOCABULARY & PHRASES (organized as per requirements)
  vocabulary: [
    // Key Vocabulary
    {
      item: "name",
      explanation:
        "Your full name as it appears on your work ID, commits, and email signature. Use your preferred name if appropriate.",
      example: "My name is Alex Johnson. You might know me as 'AJ' on Slack.",
      pronunciation: "/neɪm/",
    },
    {
      item: "professional background",
      explanation:
        "Your career path, previous roles, and key experiences that shape your current work.",
      example:
        "My professional background includes five years in backend development before transitioning to full-stack.",
      pronunciation: "/prəˈfeʃənl ˈbækɡraʊnd/",
    },
    {
      item: "current role",
      explanation: "Your job title, responsibilities, and seniority level.",
      example:
        "My current role is Senior Software Engineer, focusing on API design and team leadership.",
      pronunciation: "/ˈkɜːrənt roʊl/",
    },
    {
      item: "technical expertise",
      explanation: "The technologies, frameworks, and tools you specialize in.",
      example:
        "My technical expertise centers on React, Node.js, and cloud architectures.",
      pronunciation: "/ˈteknɪkl ˌɛkspɜːrˈtiːz/",
    },
    {
      item: "work location",
      explanation:
        "Whether you're in-office, remote, or hybrid, and your general location if relevant.",
      example:
        "I work remotely from São Paulo, Brazil, and collaborate across three time zones.",
      pronunciation: "/wɜːrk loʊˈkeɪʃən/",
    },
  ],

  // Phrasal Verbs
  phrasalVerbs: [
    {
      item: "log in",
      explanation:
        "Access digital systems, applications, or accounts with credentials.",
      example:
        "I need to log in to the development environment before we start debugging.",
      pronunciation: "/lɒɡ ɪn/",
    },
    {
      item: "sign up",
      explanation:
        "Create new accounts or register for services and platforms.",
      example:
        "New team members need to sign up for our internal tools during onboarding.",
      pronunciation: "/saɪn ʌp/",
    },
    {
      item: "check in",
      explanation:
        "Report your status, location, or availability in both security and collaborative contexts.",
      example:
        "Remember to check in with your location when working from client sites.",
      pronunciation: "/tʃɛk ɪn/",
    },
  ],

  // Compound Words
  compoundWords: [
    {
      item: "workstation",
      explanation:
        "Your physical or virtual work environment and equipment setup.",
      example:
        "My workstation includes dual monitors, a mechanical keyboard, and noise-canceling headphones.",
      pronunciation: "/ˈwɜːrkˈsteɪʃən/",
    },
    {
      item: "development environment",
      explanation:
        "The technical setup, tools, and servers used for building and testing software.",
      example:
        "Our development environment supports multiple programming languages and database systems.",
      pronunciation: "/dɪˈvɛləpmənt ɛnˈvaɪərənmənt/",
    },
    {
      item: "team member",
      explanation: "A colleague within your work group or project team.",
      example:
        "As a team member, you have access to our shared documentation and code repositories.",
      pronunciation: "/tim ˈmɛmbər/",
    },
  ],

  // Introduction Phrases for Professional Settings
  functionalChunks: {
    title: "Introduction Phrases for Professional Settings",
    chunks: [
      {
        chunk: "I am [Name] and I am [Role]",
        usage: "Core self-introduction formula",
      },
      {
        chunk: "My background is in [Field]",
        usage: "Sharing relevant professional experience",
      },
      {
        chunk: "I have [X] years of experience",
        usage: "Quantifying your professional level",
      },
      {
        chunk: "Currently, I am working on [Project]",
        usage: "Describing immediate responsibilities",
      },
      {
        chunk: "I specialize in [Technology/Field]",
        usage: "Highlighting key expertise areas",
      },
      {
        chunk: "I work remotely/from [Location]",
        usage: "Setting expectations for availability and collaboration style",
      },
    ],
  },

  // 4. INTERACTIVE PRACTICE (using existing scenario and speaking properties)
  scenario:
    "You're starting with an introductions section at a team onboarding session. Cover your background, current role, technical expertise, and work situation. Then ask about your new colleagues to build team connections. Keep it professional but conversational - aim for 60-90 seconds.",
  speaking:
    "Introduce yourself as if you're meeting a new client partner: 'Hi, I am [Name], and I am [Role] at [Company]. I have been working in [Field] for [Time], specializing in [Key Technology]. Currently, I am [Working on/Focusing on]...' Practice varying your pace and emphasis to sound natural.",
  speakingPracticeMode: "conversation",

  // 5. ACTIVITIES (Reading, Listening, Grammar Practice, Pronunciation Clinic)
  readingActivity: {
    title: "Reading: Company Team Introductions",
    text: `W E L C O M E   N E W   T E A M   M E M B E R S !

Alex Reyes joins us as Senior Frontend Developer. He is originally from Mexico City but now lives in Austin, Texas. Alex is an expert in React and TypeScript. "I am very excited to work on our user experience improvements," he says.

Maria Chen is our new UX Designer. She is based in San Francisco and has been working in the tech industry for eight years. "My background is in behavioral psychology, which is really helpful for user research," Maria explains. "Currently, I am focusing on mobile app design principles."

Both Alex and Maria are hybrid workers - they split time between office and remote work. "We are a distributed team at heart," says our CTO. "Location is not a barrier to collaboration."

Welcome aboard, Alex and Maria!`,
    comprehensionQuestions: [
      {
        question: "What technical skills does Alex specialize in?",
        answer: "He is an expert in React and TypeScript.",
      },
      {
        question: "How long has Maria been working in tech?",
        answer: "She has been working in the tech industry for eight years.",
      },
      {
        question: "What field is part of Maria's professional background?",
        answer:
          "Her background is in behavioral psychology, which helps with user research.",
      },
    ],
  },

  listeningActivity: {
    title: "Listening: Technical Team Introduction",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_listening.mp3",
    transcript:
      "Hello everyone! I'm James Wilson, and I am your new Backend Engineer. I have five years of experience working with Python and Django, but I am expanding into Node.js now. My previous role was at a fintech startup in London, and I am really interested in how we handle security at our company. I work remotely from Berlin, so my timezone is CET. Looking forward to collaborating with you all!",
    comprehensionQuestions: [
      {
        question: "What is James's current job title?",
        answer: "He is the new Backend Engineer.",
      },
      {
        question: "Which programming languages does he mention?",
        answer: "He mentions Python, Django, and Node.js.",
      },
      {
        question: "Where does James work from?",
        answer: "He works remotely from Berlin.",
      },
    ],
  },

  // Grammar Practice exercises (added as part of activities)
  // 6. PRONUNCIATION CLINIC
  pronunciationClinic: {
    title: "Pronunciation Clinic: Professional Introductions",
    explanation: `Mastering introductions requires precision in two areas: individual word pronunciation and natural connection between words. Let's break down the most common challenges.`,
    examples: [
      {
        term: "'I am'",
        phonetic: "/aɪ æm/",
        tip: `The 'I' sound transitions smoothly into the 'am' with a tiny connecting 'y' sound: /ɪ/. Listen: "I-I'm" not "I... am". This linking sound is crucial for sounding natural.`,
      },
      {
        term: "developer",
        phonetic: "/dɪˈvɛləpər/",
        tip: `Four syllables with secondary stress on the third: 'de-vel-OP-er'. The 'o' is short like 'uh', never 'oh'. Common mistake: British speakers sometimes emphasize the first syllable more than Americans.`,
      },
      {
        term: "experience",
        phonetic: "/ɪkˈspɪərɪəns/",
        tip: `Four syllables: 'ex-PEER-ee-ence'. Primary stress on the second syllable. The 'x' is not pronounced - it's just the 'eks' sound. Watch for the double 'ee' sounds.`,
      },
      {
        term: "'and I am'",
        phonetic: "/ænd aɪ æm/",
        tip: `Word connection: 'and' ends with 'd' which connects to the 'a' in 'I am': "an-DA-am". In rapid speech, you often hear "an-jam" or "en-jam". Listen for this pattern in natural conversation.`,
      },
      {
        term: "professional",
        phonetic: "/prəˈfeʃənl/",
        tip: `Four syllables: 'pro-FESH-on-ul'. The 't' is silent, and the 'o' is a weak 'uh' sound. Stress on the third syllable makes this word distinctive in professional contexts.`,
      },
    ],
  },

  // 7. GLOBAL IT ACCENT LAB
  globalAccentLab: [
    {
      accent: "American English (Silicon Valley)",
      speakerBio: "Sarah, Engineering Manager from Palo Alto, California",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_accent_us.mp3",
      transcript:
        "Hey team! I'm Sarah Chen, and I am the new Engineering Manager here. I have eight years of experience in software development, and I am really focused on building high-performing teams. I'm based in Palo Alto, so feel free to grab coffee if we're both in the office!",
    },
    {
      accent: "British English (London)",
      speakerBio: "David, Senior Developer from Manchester, working in London",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_accent_uk.mp3",
      transcript:
        "Alright, everyone! I'm David Thompson, and I am your new Senior Developer. I have been working with JavaScript and React for six years now. My background is in computer science, and I am particularly interested in performance optimization. I work from our London office.",
    },
    {
      accent: "Australian English (Sydney)",
      speakerBio: "Emma, Full-Stack Engineer from Melbourne, now in Sydney",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l01_accent_aus.mp3",
      transcript:
        "G'day folks! I'm Emma Patterson, and I am the newest member of your development team. I have been coding for seven years, specialising in full-stack development. Before this, I was working in Melbourne, but now I am based right here in Sydney. Can't wait to get stuck in!",
    },
  ],
}
