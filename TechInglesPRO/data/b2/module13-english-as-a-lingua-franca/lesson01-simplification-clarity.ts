import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Simplification & Clarity",
    grammar: {
        title: "Strategies for Lexical Simplification",
        explanation: "When speaking English as a Lingua Franca (ELF), clarity is more important than complex vocabulary. The goal is mutual understanding, not linguistic perfection.\n\n- **Avoid Idioms**: Phrases like 'hit the ground running' can be confusing. Use direct language instead: 'start working effectively immediately.'\n- **Prefer Simple Verbs**: Use 'create' instead of 'spin up', 'investigate' instead of 'drill down', 'start' instead of 'kick off'.\n- **Use Active Voice**: It's generally clearer and more direct than the passive voice. 'My team developed this feature' is clearer than 'This feature was developed by my team.'",
        examples: ["**Instead of**: 'We need to think outside the box.' -> **Say**: 'We need to think of new and creative ideas.'", "**Instead of**: 'He got up to speed quickly.' -> **Say**: 'He learned the project details quickly.'"],
        commonMistakes: [
            {
                incorrect: "Let's kick off the project.",
                correct: "Let's start the project.",
                explanation: "While 'kick off' is a common phrasal verb, a simpler verb like 'start' is more universally understood in a multicultural team."
            },
            {
                incorrect: "This feature was developed by our team.",
                correct: "Our team developed this feature.",
                explanation: "The active voice ('Our team developed...') is often more direct and easier to understand than the passive voice ('was developed by...')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To be clearer, instead of 'We need to think outside the box', you should say: 'We need to think of new and ___ ideas.'",
            options: ["complex", "creative", "common"],
            answer: "creative"
        }
    },
    vocabulary: [
        { item: "ambiguous", explanation: "Having more than one possible meaning.", example: "Your instructions were ambiguous, so the team was confused." },
        { item: "concise", explanation: "Giving a lot of information clearly and in a few words.", example: "Please keep your updates concise in the stand-up meeting." },
        { item: "jargon", explanation: "Special words or expressions used by a particular profession or group that are difficult for others to understand.", example: "Try to avoid too much technical jargon when speaking to the sales team." },
        { item: "plain English", explanation: "A style of writing and speaking that is clear and avoids complicated language.", example: "The documentation should be written in plain English." }
    ],
    scenario: "You need to explain a complex technical problem to a multicultural team. Rephrase your explanation to be as simple and clear as possible, avoiding idioms and complex phrasal verbs.",
    speaking: "Explain the concept of a 'pull request' to someone who is new to software development, using only simple, direct language.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "spell out", explanation: "To explain something in a very clear way with details.", example: "Could you spell out exactly what you need me to do?" },
        { item: "get across", explanation: "Successfully communicate an idea.", example: "I tried to get my point across, but I'm not sure they understood." }
    ],
    compoundWords: [
        { item: "common ground", explanation: "A shared basis of mutual interest or agreement.", example: "Let's find some common ground to start the discussion." },
    ],
    functionalChunks: {
        title: "Functional Chunks: Simplifying Your Message",
        chunks: [
            { chunk: "In other words...", usage: "To rephrase what you just said more simply." },
            { chunk: "To put it simply...", usage: "To introduce a simplified explanation." },
            { chunk: "What I mean is...", usage: "To clarify your previous statement." },
            { chunk: "What I’m trying to say is…", usage: "To re-attempt an explanation when you feel you're not being clear." },
            { chunk: "Let me give you an example.", usage: "To illustrate a complex point with a concrete case." },
            { chunk: "If I understood correctly…", usage: "To check your understanding of what someone else said." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Linda, Team Lead from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m13_l01_accent_us.mp3",
        transcript: "Okay team, let's try to use plain English here. To put it simply, we need to fix the bug before we can deploy. Let's not use too much jargon."
      },
      {
        accent: "British English (London)",
        speakerBio: "Tom, Scrum Master from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m13_l01_accent_uk.mp3",
        transcript: "The feedback was a bit ambiguous. In other words, I'm not sure what they want. Could you spell out the requirements for me?"
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Helmut, Project Manager from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m13_l01_accent_de.mp3",
        transcript: "What I mean is, we need to be more concise in our communication. Please avoid idioms. It is better for the international team."
      }
    ],
    readingActivity: {
        title: "Reading: Simplifying for Clarity",
        text: "**Before (Complex English):**\n'Okay team, let's kick this off. We need to drill down into the root cause of this regression. It's a real can of worms. Let's not reinvent the wheel and try to get to the bottom of this ASAP. We need to hit the ground running.'\n\n**After (Plain English for an ELF context):**\n'Okay team, let's start. We need to investigate the main reason for this new bug. The problem is very complex. Let's use existing solutions if possible and try to understand the problem as soon as possible. We need to start working effectively immediately.'",
        comprehensionQuestions: [
            { question: "What is a simpler, more direct way to say 'kick this off'?", answer: "Let's start." },
            { question: "The complex text uses the idiom 'hit the ground running'. How is this rephrased in Plain English?", answer: "Start working effectively immediately." }
        ]
    }
};