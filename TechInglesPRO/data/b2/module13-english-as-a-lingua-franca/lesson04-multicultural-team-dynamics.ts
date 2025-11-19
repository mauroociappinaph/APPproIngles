import { Lesson } from '../../../types';

export const lesson04: Lesson = {
    title: "Multicultural Team Dynamics",
    grammar: {
        title: "Apologies, Clarifications, & Suggestions",
        explanation: "In multicultural teams, communication styles can vary. Mastering polite forms for apologies, clarifications, and suggestions is key to maintaining harmony and productivity.\n\n- **Apologies**: 'I apologize for the misunderstanding.' (Formal), 'Sorry, my mistake.' (Informal)\n- **Clarifications**: 'Just to clarify, you mean...?', 'Could you explain that in another way?'\n- **Suggestions**: 'Perhaps we could try...?', 'How about we...?'",
        examples: [
            "**I apologize if** my feedback was too direct.",
            "**To avoid any confusion**, let's confirm the deadline in UTC.",
            "**Perhaps we could** schedule a brief call to sync up?"
        ],
        commonMistakes: [
            {
                incorrect: "I'm sorry for my direct feedback.",
                correct: "I apologize if my feedback was too direct.",
                explanation: "Saying 'sorry for my feedback' can sound like you are apologizing for the feedback itself. 'Apologize if...' apologizes for the *way* it was delivered, which is more diplomatic."
            },
            {
                incorrect: "How about we to schedule a call?",
                correct: "How about we schedule a call? / How about scheduling a call?",
                explanation: "After 'How about we...', use the base verb. After 'How about...', use the gerund (-ing form)."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ we could schedule a brief call to sync up?",
            options: ["I think", "Perhaps", "We must"],
            answer: "Perhaps"
        }
    },
    vocabulary: [
        { item: "multicultural", explanation: "Relating to or containing several cultural or ethnic groups.", example: "Working in a multicultural team is a great learning experience." },
        { item: "timezone", explanation: "(Recycled) A region of the globe that observes a uniform standard time.", example: "The main challenge is coordinating across multiple timezones." },
        { item: "difference", explanation: "A point or way in which people or things are not the same.", example: "We need to be aware of cultural differences in communication." },
        { item: "clarify", explanation: "To make something clearer or easier to understand.", example: "Could you clarify the requirements for this task?" },
        { item: "apologize", explanation: "To express regret for something that one has done wrong.", example: "You don't need to apologize; it was a simple misunderstanding." },
        { item: "misunderstanding", explanation: "(Recycled) A failure to understand something correctly.", example: "There was a misunderstanding about the meeting time due to the timezone difference." }
    ],
    scenario: "You are a developer in a team split between LATAM and EMEA. A misunderstanding about a deadline caused a delay. You need to resolve the issue in a multicultural daily stand-up meeting.",
    speaking: "Role-play: A colleague from a different culture seems offended by your direct feedback. Start a conversation to apologize and clarify your intentions. 'Hi [Name], I wanted to apologize if my comment in the PR came across as too harsh. I just wanted to be clear, but I realize my tone might have been too direct. What I meant was...'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "smooth over", explanation: "(Recycled) To make a problem less serious.", example: "Let's have a call to smooth over this misunderstanding." },
        { item: "work out", explanation: "To find a solution to a problem.", example: "We need to work out a better system for managing deadlines across timezones." }
    ],
    didYouKnow: "The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. communication style",
        { item: "common ground", explanation: "(Recycled) A basis of shared interests or opinions.", example: "Despite our differences, we found common ground in our commitment to quality." }
    ],
    functionalChunks: {
    title: ${chunksMatch[0].match(/title:s*"([^"]*)"/)[1] ? JSON.stringify(chunksMatch[0].match(/title:s*"([^"]*)"/)[1]) : '"Functional Chunks"'},
    chunks: [
                    {
          chunk: "I think there might have been a miscommunication.",
          usage: "A polite, no-blame way to identify a problem."
        },        {
          chunk: "My apologies for the confusion.",
          usage: "A professional way to apologize for a misunderstanding."
        },        {
          chunk: "Just to make sure we're on the same page...",
          usage: "A phrase to introduce a clarification check."
        },        {
          chunk: "Moving forward, how about we...?",
          usage: "To propose a solution for the future."
        },]
  },
    listeningActivity: {
        title: "Listening: A Multicultural Team Meeting",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m13_l04_listening.mp3",
        transcript: "Okay team, I think there was a misunderstanding about the 'end of day' deadline. For our colleagues in Berlin, that's much earlier than for our team in São Paulo. My apologies, I should have specified the time in UTC. Moving forward, let's make sure all deadlines are in UTC to avoid this confusion.",
        comprehensionQuestions: [
            { question: "What was the cause of the misunderstanding?", answer: "The deadline was not specified in a common timezone (UTC), leading to confusion between team members in Berlin and São Paulo." },
            { question: "What is the proposed solution for the future?", answer: "To state all deadlines in UTC." }
        ]
    },
    readingActivity: {
        title: "Reading: Resolving a Deadline Issue",
        text: "Team Lead: 'Hi Maria. I saw your message. You seem upset that the feature wasn't ready this morning.'\n\nMaria (in Berlin): 'Yes, the deadline was yesterday EOD (End of Day).'\n\nTeam Lead: 'Ah, I see. **I think there might have been a miscommunication.** For the team in Mexico, your EOD is the middle of their workday. **My apologies for the confusion.** It was my mistake; I should have been more explicit.'\n\nMaria: 'Oh, I didn't realize the time difference was so large.'\n\nTeam Lead: '**Moving forward, how about we** state all deadlines in UTC? That way we can avoid this problem.'\n\nMaria: 'That's a great idea. Thanks for clarifying.'",
        comprehensionQuestions: [
            { question: "What was the core reason for the misunderstanding?", answer: "A deadline was set for 'End of Day' without considering the large timezone difference between team members." },
            { question: "What polite phrase did the Team Lead use to introduce the idea that there was a problem?", answer: "'I think there might have been a miscommunication.'" }
        ]
    }
};