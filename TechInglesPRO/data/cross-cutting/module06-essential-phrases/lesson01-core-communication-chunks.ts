import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Core Communication Toolkit",
    grammar: {
        title: "Building Blocks for Fluent Communication",
        explanation: "This lesson is your toolkit of high-frequency phrases, commands, and acronyms for daily work in a global tech environment. Mastering these 'chunks' allows you to communicate fluently and naturally without translating in your head. They are the essential building blocks for getting things done.",
        examples: [],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To politely ask someone to say something again, you can say: '___ you repeat that, please?'",
            options: ["Can", "Do", "Could"],
            answer: "Could"
        }
    },
    vocabulary: [],
    scenario: "Practice using the essential phrases in a role-play where you are a new employee asking for help and information.",
    speaking: "Introduce yourself and ask for help with a technical problem using phrases from the list.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    didYouKnow: "English became the world's lingua franca after World War II, but the foundations were laid during the British Empire's global reach and American technological dominance. English became the world's lingua franca after World War II, but the foundations were laid during the British Empire's global reach and American technological dominance. English became the world's lingua franca after World War II, but the foundations were laid during the British Empire's global reach and American technological dominance. The Ultimate IT & Business Phrasebook I’m a [role]. / I work as a [developer/designer].",
            { chunk: "I work on [feature/task].", usage: "To describe your current work." },
            { chunk: "I’m from [country/city].", usage: "To say where you are from." },
            
            // Communication Repair
            { chunk: "Could you repeat that, please?", usage: "To ask someone to say something again." },
            { chunk: "I’m sorry, I didn’t catch that.", usage: "A more natural way to ask for repetition." },
            { chunk: "Could you speak more slowly, please?", usage: "To ask someone to reduce their speed of speech." },
            { chunk: "Can you clarify?", usage: "To ask for a simpler explanation." },
            { chunk: "I meant...", usage: "To correct something you said." },
            { chunk: "Let’s backtrack.", usage: "To go back to a previous point in a conversation." },
            { chunk: "Could you spell that for me?", usage: "To ask someone to spell a word you don't know." },
            { chunk: "What does [word] mean?", usage: "To ask for the definition of a word." },

            // IT & Workflow Chunks
            { chunk: "Let’s sync up.", usage: "To suggest a meeting to get aligned." },
            { chunk: "I’m on it.", usage: "To confirm you are starting to work on a task." },
            { chunk: "Ping me when you're free.", usage: "Informal way to say 'contact me'." },
            { chunk: "I'll troubleshoot the issue.", usage: "To say you will investigate and try to find the cause of a problem." },
            { chunk: "I need to debug this function.", usage: "To say you will look for and fix errors in the code." },
            { chunk: "I'm going to push to prod.", usage: "Informal for 'deploy to the production environment'." },
            { chunk: "We're doing a soft launch first.", usage: "To release a product to a limited audience." },
            { chunk: "I'll do a rollback.", usage: "To revert to a previous version of the software." },
            
            // Business Acronyms
            { chunk: "FYI (For Your Information)", usage: "To share information that doesn't require an action." },
            { chunk: "What's the ETA (Estimated Time of Arrival)?", usage: "To ask when something will be finished." },
            { chunk: "Please do this ASAP (As Soon As Possible).", usage: "To indicate a task is urgent." },
            
            // Scheduling & Time Management
            { chunk: "The meeting is at [time] on [day].", usage: "To state a scheduled event." },
            { chunk: "The deadline is on [date].", usage: "To state a final delivery date." },
            { chunk: "I’ll get back to you by EOD (End of Day).", usage: "To promise a response before the end of the workday." },
            { chunk: "Can we reschedule?", usage: "To ask to move a meeting." },
            { chunk: "I'm pushing this to next week.", usage: "To postpone a task or meeting." },

            // Reporting Problems
            { chunk: "There is a problem with [the server].", usage: "To report a problem." },
            { chunk: "We're experiencing some downtime.", usage: "To report that a service is not available." }
        ]
    }
};
