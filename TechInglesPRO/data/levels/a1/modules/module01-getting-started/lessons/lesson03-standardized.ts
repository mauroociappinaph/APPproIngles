import { createLessonTemplate } from "../../../../../schemas/lesson-builder"

// Estandarización completa de Lesson 03: Numbers, Dates, and Schedules
export const lesson03 = createLessonTemplate(
  "a1",
  "module01-getting-started",
  "lesson03-standardized",
)
  .setTitle("Numbers, Dates, and Schedules")
  .setDifficulty("Beginner")
  .setObjective(
    "Master time management vocabulary and prepositions for professional scheduling in tech environments",
  )
  .addVocabulary([
    {
      item: "meeting",
      explanation:
        "A scheduled event where people discuss topics, plan, or make decisions.",
      example: "We have a team meeting every morning at 9 AM.",
      pronunciation: "/ˈmiːtɪŋ/",
    },
    {
      item: "deadline",
      explanation:
        "The final date or time by which something must be completed.",
      example: "The deadline for this sprint is Friday at 5 PM.",
      pronunciation: "/ˈdɛdlaɪn/",
    },
    {
      item: "sprint",
      explanation:
        "A short period of time (usually 1-4 weeks) in which a team works to complete a set amount of work.",
      example: "This feature is planned for the next two-week sprint.",
      pronunciation: "/sprɪnt/",
    },
    {
      item: "timeline",
      explanation: "A visual representation of events in chronological order.",
      example: "The project timeline shows all key dates and milestones.",
      pronunciation: "/ˈtaɪmlaɪn/",
    },
    {
      item: "workflow",
      explanation: "The sequence of steps involved in a work process.",
      example: "Our team has an efficient agile workflow.",
      pronunciation: "/ˈwɜːrkfloʊ/",
    },
  ])
  .addPhrasalVerbs([
    {
      item: "set up",
      explanation: "Organize, configure, or prepare something for use.",
      example: "Can you set up a meeting for next Tuesday?",
      pronunciation: "/sɛt ʌp/",
    },
    {
      item: "check in",
      explanation: "Report your progress or status, common in daily stand-ups.",
      example: "Let's check in to see the progress on this task.",
      pronunciation: "/tʃɛk ɪn/",
    },
    {
      item: "put off",
      explanation: "Postpone or delay something to a later time.",
      example: "We have to put off the deployment until Monday.",
      pronunciation: "/pʊt ɒf/",
    },
    {
      item: "move up",
      explanation: "Bring something forward to an earlier date or time.",
      example: "Can we move up the deadline to Wednesday?",
      pronunciation: "/muːv ʌp/",
    },
  ])
  .addCompoundWords([
    {
      item: "stand-up",
      explanation: "A short daily team meeting where members share progress.",
      example: "We have a 15-minute stand-up every morning.",
      pronunciation: "/ˈstænd ʌp/",
    },
    {
      item: "time zone",
      explanation: "A region that observes a uniform standard time.",
      example: "Our team spans three different time zones.",
      pronunciation: "/taɪm zoʊn/",
    },
  ])
  .setGrammar({
    title: "Prepositions of Time (at, on, in)",
    explanation: `Time prepositions are crucial for clear communication in technical environments. The choice between "at," "on," and "in" depends on the time reference:

**at**: Used for specific, precise moments
**on**: Used for days, specific dates, and named time periods
**in**: Used for longer time periods and general time frames

Mastering these prepositions ensures your scheduling communications are understood correctly across international teams.`,
    usage: `In tech, schedules are everything. Use these prepositions to coordinate deadlines, meetings, deployments, and project timelines. Incorrect preposition use can lead to missed meetings or misunderstood deadlines.`,
    rules: [
      { from: "Specific times", to: "at (at 3:00 PM, at noon)" },
      { from: "Days and dates", to: "on (on Monday, on July 15th)" },
      { from: "Long periods", to: "in (in August, in Q3, in the morning)" },
    ],
    examples: [
      "**Precise Times:** The stand-up is **at** 9:30 AM / The deployment starts **at** midnight.",
      "**Days/Dates:** The sprint ends **on** Friday / The deadline is **on** December 31st.",
      "**Long Periods:** The project launches **in** Q2 / We work **in** the afternoon.",
      "**Tech Context:** The code freeze is **on** Wednesday **at** 6 PM / The review happens **in** the sprint.",
    ],
    commonMistakes: [
      {
        incorrect: "The meeting is on 3 o'clock.",
        correct: "The meeting is at 3 o'clock.",
        explanation:
          "For specific clock times, always use 'at'. Never use 'on' with times.",
      },
      {
        incorrect: "The project launches on Q3.",
        correct: "The project launches in Q3.",
        explanation:
          "For longer periods like months, quarters, and years, use 'in', not 'on'.",
      },
      {
        incorrect: "We have a meeting in Monday.",
        correct: "We have a meeting on Monday.",
        explanation:
          "For days of the week, use 'on'. Reserve 'in' for longer time frames.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "Our sprint review meeting is scheduled ___ Thursday ___ 4:00 PM.",
      options: ["on / at", "at / on", "in / on"],
      answer: "on / at",
    },
  })
  .setDidYouKnow(
    "In American English, dates are written Month/Day/Year (e.g., 12/25/2024), while in British English it's Day/Month/Year (e.g., 25/12/2024). This difference caused Amazon's stock to plummet in 1999 when a software bug interpreted British date formats as invalid transactions worth millions!",
  )
  .setFunctionalChunks({
    title: "Time Management Phrases",
    chunks: [
      {
        chunk: "When would be a good time?",
        usage: "Ask for convenient scheduling options.",
      },
      {
        chunk: "Let's sync up tomorrow.",
        usage: "Propose a future meeting to align.",
      },
      {
        chunk: "What's your availability?",
        usage: "Ask about someone's free time slots.",
      },
      {
        chunk: "I'm double-booked then.",
        usage: "Politely decline due to scheduling conflict.",
      },
      {
        chunk: "Can we reschedule?",
        usage: "Request to change a meeting time.",
      },
    ],
  })
  .setScenario(
    "You're coordinating a complex project with an international team spanning different time zones. Schedule key meetings, set deadlines, and ensure everyone understands the timeline. Practice explaining schedule changes and time-sensitive communications.",
  )
  .setSpeaking(
    "Here is our sprint schedule: Planning meeting on Monday at 10 AM, code freeze on Wednesday by 6 PM, deployment on Friday at noon. The final deadline for user testing is next Thursday.",
  )
  .setReadingActivity({
    title: "Reading: Global Team Schedule Coordination",
    text: `**TEAM CALENDAR - WEEK OF JULY 15th**

**Monday, July 15th**
- Daily Stand-up: 9:00 AM UTC (10:00 AM London, 4:00 AM San Francisco)
- Sprint Planning: 2:00 PM UTC (3:00 PM Berlin, 6:00 AM Sydney)

**Wednesday, July 17th**
- Code Review: 11:00 AM UTC (12:00 PM Moscow, 7:00 PM Tokyo)
- Client Demo: 4:00 PM UTC (5:00 PM Paris, 10:00 PM Singapore)

**Friday, July 19th**
- Deployment Window: 8:00 PM - 11:00 PM UTC
- Sprint Retrospective: Saturday 10:00 AM UTC (Sunday 7:00 PM Melbourne)

**Important Notes:**
- All deadlines are in UTC to avoid time zone confusion
- Use the shared calendar for booking meetings
- Include time zone conversions in meeting invites`,
    comprehensionQuestions: [
      {
        question: "What time is the daily stand-up in London?",
        answer: "10:00 AM London (UTC+1).",
      },
      {
        question: "When does the deployment window start?",
        answer: "8:00 PM UTC on Friday.",
      },
      {
        question: "Why does the team use UTC for deadlines?",
        answer: "To avoid time zone confusion with the international team.",
      },
    ],
  })
  .setListeningActivity({
    title: "Listening: A Quick Question",
    audioSrc:
      "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l03_listening.mp3",
    transcript:
      "Product Manager: The deadline is currently set for Friday at 5 PM. But we've had some scope changes. Can we move the deadline to next Monday?\n\nTechnical Lead: I'm concerned about that. If we extend it to Monday, the deployment will happen during our maintenance window. Plus, the team has other commitments in the sprint. What if we break this into two phases instead?\n\nProduct Manager: That makes sense. Phase 1 by Friday, Phase 2 by Monday. Let's adjust the timeline.",
    comprehensionQuestions: [
      {
        question: "What is the current deadline?",
        answer: "Friday at 5 PM.",
      },
      {
        question: "Why can't they extend to Monday?",
        answer:
          "It would conflict with the maintenance window and team commitments.",
      },
      {
        question: "What solution do they propose?",
        answer: "Break the work into two phases with different deadlines.",
      },
    ],
  })
  .setPronunciationClinic({
    title: "Pronunciation Clinic: Rising Intonation",
    explanation:
      "Clear pronunciation of time expressions prevents misunderstandings in scheduling. Focus on sounding natural when saying dates, times, and numbers.",
    examples: [
      {
        term: "deadline",
        phonetic: "/ˈdɛdlaɪn/",
        tip: "The stress is on the first syllable. Avoid pronouncing the 'e' - it's silent.",
      },
      {
        term: "o'clock",
        phonetic: "/əˈklɒk/",
        tip: "The 'o' is unstressed and becomes a schwa sound. Never pronounce it as individual letters.",
      },
      {
        term: "schedule",
        phonetic: "/ˈʃɛdjuːl/",
        tip: "The 'sch' is pronounced as /ʃ/, like in 'ship'. Stress on the first syllable.",
      },
      {
        term: "a.m./p.m.",
        phonetic: "/ˌeɪˈɛm/, /ˌpiːˈɛm/",
        tip: "Say the individual letters clearly. 'A.M.' means 'before noon', 'P.M.' means 'after noon'.",
      },
    ],
  })
  .setGlobalAccentLab([
    {
      accent: "American English (Midwest)",
      speakerBio: "John, Project Manager from Chicago, Illinois",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l03_accent_us.mp3",
      transcript:
        "Okay team, the deadline for this task is on Friday at 5 PM. The sprint review meeting is scheduled for next Monday at 10 AM in the main conference room.",
    },
    {
      accent: "British English (Manchester)",
      speakerBio: "Susan, Scrum Master from Manchester, England",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l03_accent_uk.mp3",
      transcript:
        "Right, let's look at the schedule. The daily stand-up is at half nine tomorrow, and the sprint planning is at two o'clock on Wednesday. The deadline is Friday.",
    },
    {
      accent: "Australian English (Sydney)",
      speakerBio: "Mike, Developer from Sydney, Australia",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l03_accent_au.mp3",
      transcript:
        "G'day team! The deployment window is open from 8 PM until 11 PM UTC tonight. We've got the retro first thing Saturday morning, around 10 AM UTC.",
    },
  ])
  .build()
