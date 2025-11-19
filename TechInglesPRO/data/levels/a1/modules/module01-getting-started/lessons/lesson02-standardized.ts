import { createLessonTemplate } from "../../../../../schemas/lesson-builder"

// Estandarización completa de Lesson 02: Personal Information in IT
export const lesson02 = createLessonTemplate(
  "a1",
  "module01-getting-started",
  "lesson02-standardized",
)
  .setTitle("Personal Information in IT")
  .setDifficulty("Beginner")
  .setObjective(
    "Develop confidence in sharing and gathering personal information in professional IT settings, understanding workplace-appropriate topics and cultural sensitivities",
  )
  .addVocabulary([
    {
      item: "email",
      explanation: "Electronic mail used for professional communication.",
      example: "My work email is jsmith@company.com.",
      pronunciation: "/ˈiːmeɪl/",
    },
    {
      item: "phone number",
      explanation: "A series of digits used to contact someone.",
      example: "You can reach me at extension 1234.",
      pronunciation: "/foʊn ˈnʌmbər/",
    },
    {
      item: "experience",
      explanation: "Knowledge or skill from doing or seeing things.",
      example: "She has 5 years of experience in cloud computing.",
      pronunciation: "/ɪkˈspɪriəns/",
    },
    {
      item: "background",
      explanation: "A person's education, experience, or social circumstances.",
      example: "My background is in computer science.",
      pronunciation: "/ˈbækɡraʊnd/",
    },
    {
      item: "skills",
      explanation: "Abilities to do things well, especially learned ones.",
      example: "My key skills include JavaScript and React development.",
      pronunciation: "/skɪlz/",
    },
    {
      item: "colleague",
      explanation: "A person you work with.",
      example: "Sara is one of my colleagues from the frontend team.",
      pronunciation: "/ˈkɑːliːɡ/",
    },
  ])
  .addPhrasalVerbs([
    {
      item: "work with",
      explanation: "To collaborate or cooperate with someone or something.",
      example: "I work with a team of 8 developers.",
      pronunciation: "/wɜːrk wɪð/",
    },
    {
      item: "specialize in",
      explanation: "To concentrate on and become expert in a particular area.",
      example: "He specializes in cybersecurity and network protection.",
      pronunciation: "/ˈspɛʃəlaɪz ɪn/",
    },
    {
      item: "focus on",
      explanation: "To give attention to one particular thing.",
      example: "Our team focuses on improving user experience.",
      pronunciation: "/ˈfoʊkəs ɑːn/",
    },
    {
      item: "deal with",
      explanation: "To handle or manage a situation or person.",
      example: "As a developer, I deal with complex code every day.",
      pronunciation: "/dil wɪð/",
    },
  ])
  .addCompoundWords([
    {
      item: "contact information",
      explanation: "Details needed to reach someone (email, phone, etc.).",
      example: "Please update your contact information in the HR system.",
      pronunciation: "/ˈkɑːntækt ˌɪnfərˈmeɪʃən/",
    },
    {
      item: "background check",
      explanation: "An investigation of a person's history before hiring.",
      example: "Many companies require background checks for IT positions.",
      pronunciation: "/ˈbækɡraʊnd tʃɛk/",
    },
  ])
  .setGrammar({
    title: "Possessive Forms and Personal Questions",
    explanation: `**Possessive Forms:** Show ownership or relationship
- 's for people/places: Sarah's project, company's policy
- s' for plural nouns: developers' skills, managers' decisions

**Question Forms:** WH-questions for gathering information
- What + be/do/have: What is your email? What do you specialize in?
- Where + be: Where are you from? Where is your office?

**Professional Usage:** Gathering and sharing appropriate personal information builds workplace relationships while maintaining privacy boundaries.`,
    usage: `In professional IT environments, questions focus on work-relevant information: skills, experience, team roles. Avoid overly personal questions unless rapport is established. Possessive forms describe ownership of projects, tools, and responsibilities.`,
    rules: [
      {
        from: "Singular Possessive",
        to: "Noun + 's: the developer's laptop, Maria's team",
      },
      {
        from: "Plural Possessive",
        to: "Noun + s': the developers' office, managers' meeting",
      },
      {
        from: "WH- Questions",
        to: "WH-word + Subject + Verb: What is your role? Where do you work?",
      },
    ],
    examples: [
      "**Possessives:** This is Sarah's project. Our team's workspace. The developers' tools.",
      "**Questions:** What do you do here? Where are you from? What is your experience?",
      "**IT Context:** What's your email address? Where's your office? What are your skills?",
      "**Professional:** I work with the backend team. My background is in computer science.",
    ],
    commonMistakes: [
      {
        incorrect: "What is your mail email?",
        correct: "What is your email address?",
        explanation: "Use specific terms. 'Email' is concise and professional.",
      },
      {
        incorrect: "The team's project",
        correct: "The team's project / Our project",
        explanation:
          "Possessive shows ownership. Consider using 'our' for team ownership.",
      },
      {
        incorrect: "Where you work?",
        correct: "Where do you work?",
        explanation:
          "WH-questions need auxiliary verbs (do/did/will) except for 'be'.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "___ is your work email address?",
      options: ["What", "Where", "How"],
      answer: "What",
    },
  })
  .setDidYouKnow(
    "According to a Microsoft study, workplace relationships built through appropriate personal information sharing can increase team productivity by 25%. IT professionals who know each other's backgrounds and skills collaborate more effectively, leading to better code quality and faster problem-solving!",
  )
  .setFunctionalChunks({
    title: "Professional Information Sharing",
    chunks: [
      {
        chunk: "My email is [address]",
        usage: "Providing contact information during onboarding.",
      },
      {
        chunk: "I specialize in [area]",
        usage: "Describing your technical expertise briefly.",
      },
      {
        chunk: "My background is in [field]",
        usage: "Summarizing your professional education/experience.",
      },
      {
        chunk: "You can reach me at [extension]",
        usage: "Providing internal contact details.",
      },
      {
        chunk: "My skills include [technologies]",
        usage: "Listing key technical competencies.",
      },
    ],
  })
  .setScenario(
    "You're joining a new software development team. During orientation week, introduce yourself to colleagues from different departments, exchange contact information, and learn about their roles and expertise. Practice asking and answering questions about skills, experience, and responsibilities without crossing professional boundaries.",
  )
  .setSpeaking(
    "Hi, I'm Alex, the new backend developer. My background is in computer science, and I specialize in Node.js and database design. I've worked on e-commerce platforms and APIs. What about you? What do you work on here?",
    "conversation",
  )
  .setReadingActivity({
    title: "Reading: IT Team Member Profiles",
    text: `**TechCorp Development Team Directory**

**Sarah Chen - Senior Frontend Developer**
Email: sarah.chen@techcorp.com
Phone: Ext. 2345
Skills: React, TypeScript, UI/UX Design
Background: Computer Science degree (5 years experience)
Specialization: User interface optimization and accessibility
Quote: "I love creating interfaces that users actually enjoy using."

**Mike Rodriguez - DevOps Engineer**
Email: mike.rodriguez@techcorp.com
Phone: Ext. 3456
Skills: AWS, Docker, Kubernetes, CI/CD
Background: Systems Administration (6 years experience)
Specialization: Cloud infrastructure and automation
Quote: "If it can be automated, it should be automated."

**Emma Wilson - QA Lead**
Email: emma.wilson@techcorp.com
Phone: Ext. 4567
Skills: Test automation, Selenium, API testing
Background: Software Testing certification (4 years experience)
Specialization: Quality assurance and performance testing
Quote: "Quality is not an act, it is a habit."

**Contact Information Update Form**
All team members should ensure their contact information is current. This helps with project coordination and ensures everyone can reach you for urgent issues.`,
    comprehensionQuestions: [
      {
        question: "What is Sarah Chen's email address?",
        answer: "sarah.chen@techcorp.com.",
      },
      {
        question: "What does Mike Rodriguez specialize in?",
        answer: "Cloud infrastructure and automation.",
      },
      {
        question: "How long has Emma Wilson been in QA?",
        answer: "4 years.",
      },
    ],
  })
  .setListeningActivity({
    title: "Listening: A Quick Question",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l02_listening.mp3",
    transcript:
      "Team Lead: Welcome everyone to our team meeting. Let's quickly introduce ourselves since we have a new team member.\n\nSarah: Hi, I'm Sarah. I'm a frontend developer with React experience. My email is sarah@company.com. I work on user interfaces normally.\n\nMike: Hello. I'm Mike from DevOps. I handle deployment and infrastructure. You can reach me at mike@company.com. I specialize in AWS.\n\nNew Team Member: Nice to meet you both. I'm Alex, the new developer. My background is in full-stack development. What do you recommend for learning our codebase?\n\nTeam Lead: Great question, Alex. Sarah and Mike's contact information is also in the team directory. Let's plan some pairing sessions.",
    comprehensionQuestions: [
      {
        question: "What is Sarah's email address?",
        answer: "sarah@company.com.",
      },
      {
        question: "What does Mike specialize in?",
        answer: "AWS.",
      },
      {
        question: "Who is joining the team?",
        answer: "Alex, the new developer.",
      },
    ],
  })
  .setPronunciationClinic({
    title: "Pronunciation Clinic: Rising Intonation",
    explanation:
      "When sharing professional information, stress key details like your role, skills, and contact information. Use clear articulation for technical terms and proper word stress to convey expertise.",
    examples: [
      {
        term: "My SPE-cial-za-tion is Re-ACT",
        phonetic: "/maɪ ˌspɛʃəlɪˈzeɪʃən ɪz riˈækt/",
        tip: "Stress 'specialization' and technology names. Break compound words clearly.",
      },
      {
        term: "My EX-per-i-ence is in cloud com-PUT-ing",
        phonetic: "/maɪ ɪkˈspɪriəns ɪz ɪn klaʊd kəmˈpjuːtɪŋ/",
        tip: "Stress 'experience' and technical fields. Compound adjectives get both words stressed.",
      },
    ],
  })
  .setGlobalAccentLab([
    {
      accent: "Indian English (Mumbai)",
      speakerBio: "Priya Patel, Software Engineer from Mumbai",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l02_accent_in_mum.mp3",
      transcript:
        "Hello! I am Priya. My background is in computer applications. I specialize in Java and Spring framework. My email is priya.patel@company.com. I have three years experience. Nice to meet you!",
    },
    {
      accent: "South African English (Cape Town)",
      speakerBio: "David Nkosi, Data Engineer from Cape Town",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l02_accent_za_cpt.mp3",
      transcript:
        "Good day! I'm David. I work with big data technologies. My specialisation is in Python and SQL. You can reach me at david.nkosi@company.com. I bring seven years experience to the team.",
    },
    {
      accent: "Canadian English (Toronto)",
      speakerBio: "Jennifer Liu, Product Manager from Toronto",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l02_accent_ca_tor.mp3",
      transcript:
        "Hi there! I'm Jennifer from Product Management. My background is in business and technology. I focus on user experience and agile methodologies. My email's jennifer.liu@company.com. Glad to be on the team!",
    },
  ])
  .build()
