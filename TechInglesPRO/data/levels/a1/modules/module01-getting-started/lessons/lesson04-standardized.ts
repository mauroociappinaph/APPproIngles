import { createLessonTemplate } from "../../../../../schemas/lesson-builder"

// Estandarización completa de Lesson 04: Asking Questions & Giving Short Answers
export const lesson04 = createLessonTemplate(
  "a1",
  "module01-getting-started",
  "lesson04-standardized",
)
  .setTitle("Asking Questions & Giving Short Answers")
  .setDifficulty("Beginner")
  .setObjective(
    "Master question formation and short answer techniques for effective technical communication in workplace scenarios",
  )
  .addVocabulary([
    {
      item: "laptop",
      explanation:
        "A portable personal computer used for work and development.",
      example: "I need to reboot my laptop after the system update.",
      pronunciation: "/ˈlæptɒp/",
    },
    {
      item: "keyboard",
      explanation: "The input device used for typing commands and code.",
      example:
        "The keyboard shortcuts can significantly speed up your development workflow.",
      pronunciation: "/ˈkiːbɔːrd/",
    },
    {
      item: "headset",
      explanation:
        "A combination of headphones with a microphone for audio communication.",
      example:
        "Please use your headset during the video conference to reduce background noise.",
      pronunciation: "/ˈhɛdsɛt/",
    },
    {
      item: "server",
      explanation:
        "A computer system that provides resources and services to other computers.",
      example:
        "The development team is working on migrating to the new cloud server.",
      pronunciation: "/ˈsɜːrvər/",
    },
    {
      item: "firewall",
      explanation:
        "A security system that controls incoming and outgoing network traffic.",
      example:
        "Make sure the firewall is configured before deploying to production.",
      pronunciation: "/ˈfaɪəwwɔːl/",
    },
    {
      item: "interface",
      explanation:
        "The point of interaction between a user and a computer system.",
      example: "The user interface needs to be more intuitive for new users.",
      pronunciation: "/ˈɪntərfeɪs/",
    },
  ])
  .addPhrasalVerbs([
    {
      item: "log in",
      explanation:
        "To access a computer system using authentication credentials.",
      example: "Please log in to your account to access the development tools.",
      pronunciation: "/lɒɡ ɪn/",
    },
    {
      item: "sign up",
      explanation: "To register for a new account or service.",
      example: "You need to sign up for the project management platform.",
      pronunciation: "/saɪn ʌp/",
    },
    {
      item: "fill out",
      explanation: "To complete a form with required information.",
      example: "Please fill out the onboarding questionnaire.",
      pronunciation: "/fɪl aʊt/",
    },
    {
      item: "check in",
      explanation:
        "To verify access or report progress in development (similar to git check-in).",
      example:
        "Let me check in with you about the progress on the API endpoints.",
      pronunciation: "/tʃɛk ɪn/",
    },
  ])
  .addCompoundWords([
    {
      item: "user interface",
      explanation:
        "The visual part of an application that users interact with directly.",
      example:
        "The user interface should follow the company's design system guidelines.",
      pronunciation: "/ˈjuːzər ˈɪntərfeɪs/",
    },
    {
      item: "technical support",
      explanation:
        "Assistance provided to solve technical problems or questions.",
      example:
        "Our technical support team is available 24/7 for urgent issues.",
      pronunciation: "/ˈtɛknɪkəl səˈpɔːrt/",
    },
  ])
  .setGrammar({
    title: "Question Formation & Short Answers",
    explanation: `**Question Formation:** There are two primary question structures:

**1. Yes/No Questions:**
- To be: Subject + Auxiliary + Subject...? → Answer: Yes/No + Subject + Auxiliary/Not
- Other verbs: Auxiliary + Subject + Verb...? → Answer: Yes/No + Subject + Auxiliary/Not

**2. WH- Questions:**
- WH-word + Auxiliary + Subject + Verb...?
- WH-word moves to the front: What can I do? vs. I can do what?

**Short Answers:** Always include the auxiliary verb for politeness and natural flow. They're essential for quick confirmations and avoiding repetition.`,
    usage: `Question formation is critical in tech environments. Developers, testers, and managers ask precise questions daily. Short answers keep conversations efficient - 'Do you have time to debug this?' 'No, I don't.' or 'Can you deploy?' 'Yes, I can.'`,
    rules: [
      {
        from: "To be (Yes/No)",
        to: "Subject + be? → Yes/No + Subject + am/is/are/was/were(not)",
      },
      {
        from: "Other verbs (Yes/No)",
        to: "Auxiliary + Subject + Verb? → Yes/No + Subject + Auxiliary(not)",
      },
      { from: "Wh- questions", to: "Wh-word + Auxiliary + Subject + Verb?" },
      {
        from: "Short answers",
        to: "Always include auxiliary verb: Yes, I do / No, he isn't",
      },
    ],
    examples: [
      "**To Be Questions:** Is she the new developer? → Yes, she is. / Are you from IT? → No, I'm not.",
      "**Other Verb Questions:** Do you work here? → Yes, I do. / Does he have access? → No, he doesn't.",
      "**WH- Questions:** Where is the server room? / When can we meet? / How does this work?",
      "**Tech Context:** Are you on the dev team? → Yes, I am. / Do you have admin rights? → No, I don't.",
    ],
    commonMistakes: [
      {
        incorrect: "You are the new designer?",
        correct: "Are you the new designer?",
        explanation:
          "For questions with 'to be', invert subject and verb. No need for do/does auxiliary.",
      },
      {
        incorrect: "The server is running well?",
        correct: "Is the server running well?",
        explanation:
          "Remember inversion: Auxiliary comes before subject in questions.",
      },
      {
        incorrect: "Yes, I have.",
        correct: "Yes, I do.",
        explanation:
          "Short answers always include the auxiliary. 'Have' doesn't match the question 'Do you have?'",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "___ you have access to the deployment server? → No, I ___.",
      options: ["Do/don't", "Are/aren't", "Can/can't"],
      answer: "Do/don't",
    },
  })
  .setDidYouKnow(
    "HTTP (HyperText Transfer Protocol) was designed as a Q&A system between browsers (clients) and servers. Browsers 'ask' for web pages using GET requests, and servers 'answer' with status codes (200 OK, 404 Not Found, etc.). The entire web architecture is built on this fundamental question-and-answer mechanism - no wonder clear questioning skills are essential for developers!",
  )
  .setFunctionalChunks({
    title: "Functional Chunks: Professional Questions",
    chunks: [
      {
        chunk: "Excuse me, I have a question.",
        usage:
          "A polite way to interrupt and ask for information in professional settings.",
      },
      {
        chunk: "Do you have a moment?",
        usage: "To check availability before asking detailed questions.",
      },
      {
        chunk: "Could you walk me through...?",
        usage: "To request step-by-step instructions or explanations.",
      },
      {
        chunk: "Just to confirm my understanding...",
        usage: "To check you've understood correctly before proceeding.",
      },
      {
        chunk: "Would you mind if I asked...?",
        usage:
          "To ask permission before posing potentially sensitive questions.",
      },
    ],
  })
  .setScenario(
    "You're in your first week at a new tech company. You need to ask colleagues about technical tools, company processes, and team protocols. Practice using appropriate questions and giving clear short answers throughout your onboarding process.",
  )
  .setSpeaking(
    "Excuse me, I have a question about the deployment process. Do you have time to walk me through how the staging server works?",
    "conversation",
  )
  .setReadingActivity({
    title: "Reading: New Developer Onboarding Questions",
    text: `**Slack Conversation - #engineering-help**

**New Developer:** Hi everyone! I'm Alex, the new frontend developer. I have a few questions about our setup.

First: Is this the right server for testing? I don't have access yet.
**Senior Dev:** No, it isn't. That's the old staging server. Do you have access to the new cloud instance?
**New Developer:** No, I don't. Who do I need to talk to?
**Senior Dev:** You need to speak with IT about permissions. What is your employee ID number?

**New Developer:** It's 4582. One more question - when is the daily stand-up?
**Senior Dev:** It's at 10 AM every morning. Does that work for your schedule?
**New Developer:** Yes, that does. Thank you for your help!

**New Developer:** Actually, I have a final question. Can you recommend any good tutorials for our specific framework?
**Senior Dev:** Absolutely! You're welcome. I'll send you some links now.`,
    comprehensionQuestions: [
      {
        question:
          "Is the server that Alex is trying to access the correct one?",
        answer: "No, it isn't. It's the old staging server.",
      },
      {
        question: "What is Alex's employee ID number?",
        answer: "4582.",
      },
      {
        question: "When is the daily stand-up?",
        answer: "At 10 AM every morning.",
      },
    ],
  })
  .setListeningActivity({
    title: "Listening: A Quick Question",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l04_listening_advanced.mp3",
    transcript:
      "Senior Engineer: Hi Sarah! Have you fixed the login issue? Can you tell me what you found?\n\nJunior Developer: Hi! No, I haven't fixed it yet. I have a question - are you sure this is affecting all users?\n\nSenior Engineer: Yes, I'm sure. Most users can't log in at all. What is your next step?\n\nJunior Developer: I'm going to check the database connections. Do you have time to look at this with me?\n\nSenior Engineer: Yes, I do. Let's meet in the conference room in 5 minutes.",
    comprehensionQuestions: [
      {
        question: "Has Sarah fixed the login issue?",
        answer: "No, she hasn't fixed it yet.",
      },
      {
        question: "Is the problem affecting all users?",
        answer: "Yes, most users can't log in at all.",
      },
      {
        question: "Where should they meet to review the problem?",
        answer: "In the conference room.",
      },
    ],
  })
  .setPronunciationClinic({
    title: "Pronunciation Clinic: Rising Intonation",
    explanation:
      "Perfect question intonation can make you sound more professional. Yes/No questions rise at the end (↗), WH-questions usually fall with a polite drop (↘). Pronounce WH-words clearly - they carry important information.",
    examples: [
      {
        term: "Do you have access? ↗",
        phonetic: "/duː juː hæv ˈæksɛs/",
        tip: "Yes/No questions rise at the end. 'Access' is stressed - it's the key information.",
      },
      {
        term: "What is your role? ↘",
        phonetic: "/wɒt ɪz jɔːr roʊl/",
        tip: "WH-questions fall with a polite drop. 'What' carries important contrastive stress.",
      },
      {
        term: "When is the deadline? ↘",
        phonetic: "/wɛn ɪz ðə ˈdɛdlaɪn/",
        tip: "The word 'deadline' should be clearly pronounced and stressed.",
      },
      {
        term: "Is the server running well? ↗",
        phonetic: "/ɪz ðə ˈsɜːrvər ˈrʌnɪŋ wɛl/",
        tip: "Yes/No questions rise on the final word. 'Well' carries the rising intonation.",
      },
    ],
  })
  .setGlobalAccentLab([
    {
      accent: "American English (California)",
      speakerBio: "Sam, Tech Lead from San Francisco",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l04_accent_us_ca.mp3",
      transcript:
        "Hey, have you got a question? What are you working on? Is everything set up on your machine? Do you need access to the server?",
    },
    {
      accent: "British English (London)",
      speakerBio: "Eleanor, Technical Writer from London",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l04_accent_uk_lon.mp3",
      transcript:
        "Excuse me, might I ask you a question? Could you possibly tell me where the documentation is? And would you happen to know who manages the content?",
    },
    {
      accent: "Indian English (Delhi)",
      speakerBio: "Ravi, Frontend Developer from Delhi",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l04_accent_in_del.mp3",
      transcript:
        "Hello sir! I have a small question. Is this the correct way to implement the function? Can you please clarify how this works?",
    },
  ])
  .build()
