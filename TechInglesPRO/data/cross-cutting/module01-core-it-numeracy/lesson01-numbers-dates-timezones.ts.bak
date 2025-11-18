import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Numbers, Dates, & Time Zones",
    grammar: {
        title: "International Conventions",
        explanation: "Clarity with numbers and dates is critical in IT.\n\n- **Numbers**: In English, use a comma (,) for thousands separator (1,000) and a period (.) for the decimal point (3.14).\n- **Dates**: The ISO 8601 standard (**YYYY-MM-DD**) is the safest format in international teams to avoid confusion between MM/DD/YYYY (US) and DD/MM/YYYY (rest of the world).\n- **Time**: Use a 24-hour clock (17:00) or specify AM/PM. Always include the time zone (e.g., UTC, PST, EST) when scheduling across regions.",
        examples: ["The file size is **1,024** KB.", "The deadline is **2024-12-31**.", "The meeting is at **14:00 UTC**."],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To avoid confusion in international teams, the safest date format is ___.",
            options: ["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"],
            answer: "YYYY-MM-DD"
        }
    },
    vocabulary: [
        { item: "time zone", explanation: "A region of the globe that observes a uniform standard time.", example: "Please specify the time zone for the meeting." },
        { item: "UTC (Coordinated Universal Time)", explanation: "The primary time standard by which the world regulates clocks and time.", example: "Our servers use UTC." },
        { item: "ISO 8601", explanation: "An international standard for representing dates and times.", example: "Using ISO 8601 format prevents ambiguity." },
        { item: "timestamp", explanation: "A sequence of characters denoting the date and/or time at which a certain event occurred.", example: "The log file includes a timestamp for each error." },
        { item: "Could you repeat the time in UTC?", explanation: "Pide que repitan una hora en una zona horaria específica para evitar confusiones.", example: "Sorry, I missed that. Could you repeat the time in UTC?" },
        { item: "Could you spell out the time zone?", explanation: "Pide que deletreen un acrónimo de zona horaria.", example: "A: 'The meeting is at 2 PM PST.' B: 'Could you spell out the time zone?'" },
        { item: "What does 'ISO 8601' refer to?", explanation: "Pide una aclaración sobre un estándar.", example: "You mentioned using 'ISO 8601'. What does that refer to?" }
    ],
    scenario: "Write an email to a global team to schedule a meeting. Provide the proposed time in your local time zone, as well as in UTC, and use the YYYY-MM-DD format for the date.",
    speaking: "Read the following information clearly: 'The maintenance window is scheduled for 2025-02-15 from 01:00 to 03:00 UTC. This will affect servers with IP addresses from 192.168.1.1 to 192.168.1.254.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "time difference", explanation: "The difference in hours and minutes between two time zones.", example: "What is the time difference between London and New York?" }
    ],
    didYouKnow: "Many programming languages and databases store dates and times in Unix time (the number of seconds that have elapsed since 00:00:00 UTC on 1 January 1970). This is a universal standard that avoids all time zone and daylight saving issues.",
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "Sarah, Program Manager from Seattle",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m01_l01_accent_us.mp3",
        transcript: "Okay everyone, the meeting is scheduled for 2 p.m. Pacific Time on 2024-10-28. That's ten-twenty-eight. I'll send an invite with the UTC timestamp."
      },
      {
        accent: "British English (UK)",
        speakerBio: "Charles, Operations Lead from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m01_l01_accent_uk.mp3",
        transcript: "Right, let's schedule the call for fourteen hundred hours UTC on the twenty-eighth of the tenth, twenty twenty-four. Please check the time difference for your local time zone."
      },
      {
        accent: "German English (DE)",
        speakerBio: "Peter, Engineer from Frankfurt",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m01_l01_accent_de.mp3",
        transcript: "The deadline is on the thirty-first of December. Please use the ISO 8601 format for all dates in the database."
      }
    ],
    readingActivity: {
        title: "Reading: Scheduling a Global Meeting",
        text: "Subject: Scheduling: Project Phoenix Kick-off\n\nHi Team,\n\nI would like to schedule our project kick-off meeting for next week. To avoid any confusion with time zones, I will propose a few options.\n\nPlease let me know if you are available on **2024-10-29 at 15:00 UTC**.\n\nThis would be 8:00 in Los Angeles (PST) and 16:00 in London (BST). For our team in Tokyo, I understand this is very late, so we can find another time if this does not work.\n\nOur system logs use a Unix timestamp, but for all documentation, please use the **ISO 8601** format (YYYY-MM-DD).",
        comprehensionQuestions: [
            { question: "What is the proposed date and time for the meeting in UTC?", answer: "2024-10-29 at 15:00 UTC." },
            { question: "What date format should be used for all documentation?", answer: "The ISO 8601 format (YYYY-MM-DD)." }
        ]
    }
};