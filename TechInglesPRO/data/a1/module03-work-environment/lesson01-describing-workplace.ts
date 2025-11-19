import { Lesson } from "../../../types"

export const lesson01: Lesson = {
  title: "Describing the Workplace",
  grammar: {
    title: "There is/are & Prepositions of Place",
    explanation:
      "Use **'there is'** for singular things and **'there are'** for plural things to say that something exists. Combine them with prepositions of place to describe where things are.\n- **in**: inside something (in the office)\n- **on**: on a surface (on the desk)\n- **at**: at a specific point (at reception)\n- **next to**: beside something (next to the window)",
    usage:
      "Use 'there is/are' and prepositions to describe your work environment, whether it's a physical office or a digital space like a project folder ('**There is** a new file **in** this folder.').",
    examples: [
      "**There is** a monitor **on** my desk.",
      "**There are** two new developers **in** the team.",
      "Is there a coffee machine **next to** the kitchen?",
    ],
    commonMistakes: [
      {
        incorrect: "There are a monitor on my desk.",
        correct: "There is a monitor on my desk.",
        explanation:
          "Use 'there is' for singular nouns ('a monitor') and 'there are' for plural nouns ('two monitors').",
      },
      {
        incorrect: "The monitor is in my desk.",
        correct: "The monitor is on my desk.",
        explanation:
          "Use 'on' for things that are on a surface. Use 'in' for things that are inside something, like 'in a drawer'.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "___ a coffee machine next to the kitchen?",
      options: ["Is there", "Are there", "There is"],
      answer: "Is there",
    },
  },
  vocabulary: [
    {
      item: "office",
      explanation: "The building or room where people work.",
      example: "Our office is in the city center.",
      pronunciation: "/ˈɒfɪs/",
    },
    {
      item: "remote",
      explanation: "Working from home or outside of the office.",
      example: "Our company is fully remote.",
      pronunciation: "/rɪˈmoʊt/",
    },
    {
      item: "coworking space",
      explanation:
        "A shared office space used by people from different companies.",
      example: "I sometimes work from a coworking space.",
    },
    {
      item: "desk",
      explanation: "Your work table.",
      example: "My desk is next to the window.",
      pronunciation: "/dɛsk/",
    },
    {
      item: "monitor",
      explanation: "A screen for a computer.",
      example: "I need a second monitor for my setup.",
      pronunciation: "/ˈmɒnɪtər/",
    },
    {
      item: "meeting room",
      explanation: "A room used for meetings.",
      example: "The meeting room is booked for 2 PM.",
    },
    {
      item: "surface",
      explanation: "The flat top part of an object, like a desk.",
      example: "My monitor is on the surface of my desk.",
    },
    {
      item: "along",
      explanation:
        "(Preposition) In a line next to something long, like a wall or a river.",
      example: "The meeting rooms are along the main hallway.",
    },
    {
      item: "spare room",
      explanation:
        "An extra room in a house that is not used for a specific purpose.",
      example: "My home office is in the spare room.",
    },
  ],
  scenario:
    "Describe your workspace to a new team member and make a simple request for new equipment.",
  speaking:
    "Role-play: You are a new employee. Describe your desk to your manager using prepositions (e.g., 'There is a laptop on my desk'). Then, ask for a second monitor.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "look around",
      explanation: "To explore a place.",
      example: "Let me look around the new office.",
    },
    {
      item: "show around",
      explanation: "To show a place to someone for the first time.",
      example: "On your first day, someone will show you around.",
    },
    {
      item: "settle in",
      explanation: "To become comfortable in a new place or job.",
      example: "It took me a few weeks to settle in.",
    },
  ],
  compoundWords: [
    {
      item: "workspace",
      explanation: "The physical or digital space where you work.",
      example: "I like to keep my workspace clean.",
    },
    {
      item: "home office",
      explanation: "A space in your house dedicated to work.",
      example: "I set up my home office in the spare room.",
    },
  ],
  didYouKnow:
    "In software, we also describe a 'workspace'. For example, in an IDE like VS Code, your 'workspace' contains all the files and folders for your project, along with your personal settings and configurations for that specific project.",
  readingActivity: {
    title: "Reading: Virtual Office Tour",
    text: "Welcome to your new workspace! Your desk is **next to** the big window. **On** your desk, **there is** a new laptop and one monitor. **There are** some notebooks and pens **in** the top drawer. The team's meeting room is **at** the end of the hall. If you need anything, just ask!",
        comprehensionQuestions: [
      {
        question: "What is on the desk?",
        answer: "There is a new laptop and one monitor.",
      },
    ],
  },
  globalAccentLab: [
    {
      accent: "American English (California)",
      speakerBio: "Jenna, Office Manager from Los Angeles",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m03_l01_accent_us.mp3",
      transcript:
        "Welcome! So, this is your new desk. There's a monitor and a laptop for you. There are some meeting rooms down the hall if you need one.",
    },
    {
      accent: "British English (London)",
      speakerBio: "Arthur, Team Lead from London",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m03_l01_accent_uk.mp3",
      transcript:
        "Right, so this is the office. Your desk is over there, next to the window. There is a spare monitor you can use. There are also some quiet rooms on this floor.",
    },
    {
      accent: "German English (Berlin)",
      speakerBio: "Frank, IT Support from Berlin",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m03_l01_accent_de.mp3",
      transcript:
        "Hello. In this office, there is a kitchen on the left. On your desk, there is one monitor. If you need a second one, please make a ticket.",
    },
  ],
}
