import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "What is Slang & Should You Use It?",
    difficulty: 'Advanced',
    grammar: {
        title: "Understanding Slang, Jargon & Register",
        explanation: "This lesson helps you understand informal language you might hear. The main rule for a global team is: **clarity is king**. When in doubt, use standard, professional English.\n\n- **Slang**: Very informal, often playful language specific to a group or region (e.g., 'gobsmacked'). It changes quickly and can be confusing.\n- **Jargon**: Specialized vocabulary for a profession (e.g., 'API', 'commit'). This is professional language, but should be explained to newcomers.\n- **Register**: The level of formality. Using slang in a formal report is a 'register clash' and is unprofessional.",
        usage: "The goal here is **recognition, not production**. Understand this language to follow conversations, but be very careful about using it yourself until you are confident about the context and your audience.",
        examples: [
            "**Slang**: 'I'm knackered, I've been coding for ten hours straight.' (Very informal, BrE)",
            "**Jargon**: 'We need to refactor the service to reduce technical debt.' (Professional)",
            "**Register Clash**: (In an email to a client) 'FYI, we're gonna ship the new feature soon.' -> This is too informal."
        ],
    },
    vocabulary: [
        { item: "slang", explanation: "Very informal language that is usually spoken rather than written, used especially by particular groups of people.", example: "Tech teams often develop their own internal slang." },
        { item: "jargon", explanation: "Special words and phrases that are used by particular groups of people, especially in their work.", example: "Try to avoid too much jargon when talking to non-technical stakeholders." },
        { item: "loads", explanation: "(BrE Slang) A lot of, many. Very informal.", example: "I have loads of work to do today. (Standard English: 'I have a lot of work to do.')" },
        { item: "telly", explanation: "(BrE Slang) Television. Very informal and not used in a professional context.", example: "What's on the telly tonight?" },
        { item: "thing in?", explanation: "This is not a standard English phrase. It might be an incomplete sentence like 'Did you put that thing in the box?' or a typo. It is not slang.", example: "If you hear a phrase you don't recognize, it's always best to ask for clarification." },
        { item: "gobsmacked", explanation: "(BrE Slang) Utterly astonished; astounded.", example: "I was gobsmacked when I saw how complex the legacy code was." },
        { item: "knackered", explanation: "(BrE Slang) Extremely tired.", example: "After that deployment, I'm completely knackered." },
        { item: "cheers", explanation: "(BrE) Can mean 'thank you' or 'goodbye' in informal contexts.", example: "A: 'Here's that file you wanted.' B: 'Oh, cheers!'" },
    ],
    scenario: "You are in a casual virtual coffee chat with a British colleague who uses the phrase 'I was gobsmacked by the amount of work.' Ask for clarification politely and try to understand what they mean from the context.",
    speaking: "Your Australian colleague says, 'No worries, mate, I'll get it done.' What do you think 'no worries' and 'mate' mean in this context? How would you rephrase this in more standard, global English?",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [],
    didYouKnow: "Slang can be a 'social glue' that helps a close-knit team bond. However, in a diverse, global team, it can be exclusive and create misunderstandings. The safest bet is always to use clear, standard English that everyone can understand.",
    functionalChunks: {
        title: "Functional Chunks: How to Ask About Slang Politely",
        chunks: [
            { chunk: "Sorry, I'm not familiar with that expression. What does it mean?", usage: "A polite way to ask for a definition." },
            { chunk: "Is that a British/American expression?", usage: "To ask about the origin of a word to better understand its context." },
            { chunk: "I've never heard that before, could you explain?", usage: "Another friendly way to show curiosity and ask for clarification." },
        ]
    }
};