import { Lesson } from "../../../types"

export const lesson03: Lesson = {
  title: "Numbers, Dates, and Schedules",
  grammar: {
    title: "Prepositions of Time (at, on, in)",
    explanation:
      "We use specific prepositions for time:\n- **at**: for specific times (e.g., at 3:00 PM).\n- **on**: for days and dates (e.g., on Monday, on July 15th).\n- **in**: for long periods like months, years, or parts of the day (e.g., in August, in 2024, in the morning).",
    usage:
      "In tech, schedules are everything. Use these prepositions to talk correctly about deadlines, meetings, and project timelines.",
    examples: [
      "The meeting is **at** 3 o'clock.",
      "Our sprint ends **on** Friday.",
      "The project will launch **in** Q3.",
    ],
    commonMistakes: [
      {
        incorrect: "The meeting is on 3 o'clock.",
        correct: "The meeting is at 3 o'clock.",
        explanation: "For specific clock times, always use 'at'.",
      },
      {
        incorrect: "The project will launch on Q3.",
        correct: "The project will launch in Q3.",
        explanation:
          "For longer periods like months, quarters, and years, use 'in'.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "Our sprint ends ___ Friday.",
      options: ["at", "on", "in"],
      answer: "on",
    },
  },
  vocabulary: [
    {
      item: "meeting",
      explanation: "Un evento programado donde la gente discute temas.",
      example: "We have a team meeting every morning.",
      pronunciation: "/ˈmiːtɪŋ/",
    },
    {
      item: "deadline",
      explanation: "La fecha u hora límite para completar algo.",
      example: "The deadline for this task is tomorrow.",
      pronunciation: "/ˈdɛdlaɪn/",
    },
    {
      item: "sprint",
      explanation:
        "Un corto período de tiempo (usualmente 1-4 semanas) en el que un equipo trabaja para completar una cantidad de trabajo establecida.",
      example: "This feature is planned for the next sprint.",
      pronunciation: "/sprɪnt/",
    },
    {
      item: "task",
      explanation: "Una pieza de trabajo individual que debe ser completada.",
      example: "My first task today is to review the code.",
      pronunciation: "/tɑːsk/",
    },
    {
      item: "schedule",
      explanation: "Un plan de cosas que deben ocurrir y cuándo.",
      example: "Let's check the schedule for next week.",
      pronunciation: "/ˈʃɛdjuːl/",
    },
    {
      item: "o'clock / a.m. / p.m.",
      explanation:
        "Formas de especificar la hora. 'o'clock' es para la hora en punto. 'a.m.' es por la mañana, 'p.m.' es por la tarde/noche.",
      example: "The daily is at 9 a.m. The deadline is 5 p.m.",
    },
    {
      item: "date format",
      explanation:
        "La manera de escribir una fecha (e.g., DD/MM/YYYY, MM/DD/YYYY, YYYY-MM-DD).",
      example: "Please use the YYYY-MM-DD date format.",
    },
    {
      item: "Could you repeat the date?",
      explanation: "Pide que repitan una fecha o número importante.",
      example: "The deadline is... sorry, could you repeat the date?",
    },
    {
      item: "Could you spell out the month?",
      explanation:
        "Pide que deletreen algo que puede ser confuso, como un mes.",
      example:
        "A: 'The launch is in February.' B: 'Could you spell out the month?'",
    },
    {
      item: "What does 'deadline' mean?",
      explanation: "Pide el significado de un término de planificación.",
      example: "I'm new to sprints. What does 'deadline' mean in this context?",
    },
    {
      item: "What does 'sprint' mean?",
      explanation: "Pide el significado de un término de planificación ágil.",
      example: "You mentioned a 'sprint'. What does that mean?",
    },
    {
      item: "What is a 'task'?",
      explanation: "Pide una aclaración sobre una unidad de trabajo.",
      example: "What is the difference between a 'task' and a 'project'?",
    },
    {
      item: "What does 'schedule' mean?",
      explanation: "Pide el significado de un término de planificación.",
      example: "Can you explain what the 'schedule' is?",
    },
    {
      item: "What's the difference between a.m. and p.m.?",
      explanation: "Pide una aclaración sobre las convenciones horarias.",
      example:
        "Is 9 a.m. in the morning or the evening? What's the difference?",
    },
    {
      item: "What does 'date format' mean?",
      explanation: "Pide una aclaración sobre la escritura de fechas.",
      example:
        "You said to use the correct 'date format'. What does that mean?",
    },
    {
      item: "What does 'set up a meeting' mean?",
      explanation: "Pide el significado de un phrasal verb común.",
      example: "You asked me to 'set up a meeting'. What does that mean?",
    },
    {
      item: "What does 'check in' mean?",
      explanation: "Pide el significado de un phrasal verb común en reuniones.",
      example: "What does it mean to 'check in' at the start of a meeting?",
    },
    {
      item: "What does 'put off' mean?",
      explanation:
        "Pide el significado de un phrasal verb relacionado con la planificación.",
      example: "Does 'put off' mean to cancel or to move later?",
    },
    {
      item: "What does 'move up' a meeting mean?",
      explanation: "Pide el significado de un phrasal verb de planificación.",
      example: "If we 'move up' the meeting, is it earlier or later?",
    },
    {
      item: "What is a 'timeline'?",
      explanation: "Pide el significado de un término de gestión de proyectos.",
      example: "What is a project 'timeline'?",
    },
    {
      item: "What does 'workflow' mean?",
      explanation: "Pide el significado de un término de proceso de trabajo.",
      example: "Can you explain what a 'workflow' is?",
    },
  ],
  scenario: "Planificar la agenda de un sprint.",
  speaking: "The deadline for task number 45 is on Wednesday at 5 PM.",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [
    {
      item: "set up",
      explanation: "Organizar, configurar o preparar algo.",
      example: "Can you set up a meeting for tomorrow?",
      pronunciation: "/sɛt ʌp/",
    },
    {
      item: "check in",
      explanation:
        "Reportar tu progreso o estado, común en las 'daily meetings'.",
      example: "Let's check in to see the progress.",
      pronunciation: "/tʃɛk ɪn/",
    },
    {
      item: "put off",
      explanation: "Pospoder o retrasar algo.",
      example: "We have to put off the meeting until next week.",
      pronunciation: "/pʊt ɒf/",
    },
    {
      item: "move up",
      explanation: "Adelantar algo a una fecha u hora anterior.",
      example: "Can we move up the deadline to Tuesday?",
      pronunciation: "/muːv ʌp/",
    },
  ],
  compoundWords: [
    {
      item: "timeline",
      explanation: "Una representación visual de eventos en orden cronológico.",
      example: "The project timeline shows all the key dates.",
      pronunciation: "/ˈtaɪmlaɪn/",
    },
    {
      item: "workflow",
      explanation:
        "La secuencia de pasos involucrados en un proceso de trabajo.",
      example: "Our team has a very efficient workflow.",
      pronunciation: "/ˈwɜːrkfloʊ/",
    },
  ],
  didYouKnow:
    "In American English, dates are often written Month/Day/Year (e.g., 12/25/2024), while in British English it's Day/Month/Year (e.g., 25/12/2024). This is important for international teams!",
  readingActivity: {
    title: "Reading: Team Schedule",
    text: "Hi Team,\n\nHere is the schedule for this week.\n\nThe sprint planning meeting is **on** Monday **at** 10:00 a.m. The deadline for task number 123 is **on** Wednesday.\n\nWe have a project review **in** the afternoon **on** Thursday, **at** 4 p.m. The final sprint deadline is **on** Friday **at** 5:00 p.m.\n\nOur next sprint starts **in** July.",
    comprehensionQuestions: [
      {
        question: "What is on Thursday afternoon?",
        answer: "There is a project review at 4 p.m.",
      },
    ],
  },
  globalAccentLab: [
    {
      accent: "American English (Midwest)",
      speakerBio: "John, Project Manager from Chicago",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l03_accent_us.mp3",
      transcript:
        "Okay team, the deadline for this task is on Friday at 5 p.m. The sprint review meeting is scheduled for next Monday at 10 a.m.",
    },
    {
      accent: "British English (Manchester)",
      speakerBio: "Susan, Scrum Master from Manchester",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l03_accent_uk.mp3",
      transcript:
        "Right, let's look at the schedule. We've got a meeting set up for three o'clock on Wednesday. The deadline for this sprint is Friday.",
    },
    {
      accent: "German English (Hamburg)",
      speakerBio: "Heike, Engineer from Hamburg",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l03_accent_de.mp3",
      transcript:
        "So, the task must be finished on Thursday. The meeting is at nine o'clock in the morning. Is this correct?",
    },
  ],
}
