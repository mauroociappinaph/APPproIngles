import { Lesson } from '../../../types';

export const lesson05: Lesson = {
    title: "Soft Skills & Micro-negotiation",
    grammar: {
        title: "Language of 'Soft Power'",
        explanation: "Use polite, indirect language and questions to make requests and guide decisions without being confrontational. This is key for micro-negotiations in daily tasks like code reviews or planning. The goal is to influence, not command.",
        examples: [
            "**Would you mind** adding a comment here?",
            "**Do you think we could try** a different approach?",
            "**How about we** circle back to this tomorrow?"
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Which phrase is a polite way to suggest an alternative?",
            options: ["That's wrong.", "Do you think we could try...?", "You must do this instead."],
            answer: "Do you think we could try...?"
        }
    },
    vocabulary: [
        { item: "empathy", explanation: "The ability to understand and share the feelings of another.", example: "Showing empathy helps build trust in a team." },
        { item: "constructive criticism", explanation: "Feedback that is helpful and intended to improve something.", example: "Good feedback is always constructive criticism." },
        { item: "validation", explanation: "Acknowledging and accepting another person's feelings or opinions.", example: "Validation is a key part of active listening." },
        { item: "active listening", explanation: "Fully concentrating on what is being said rather than just passively 'hearing' the message.", example: "Active listening can prevent many misunderstandings." },
        { item: "soft power", explanation: "A persuasive approach to international relations, typically involving the use of economic or cultural influence.", example: "In a team, soft power is about influencing without formal authority." },
    ],
    scenario: "A colleague has written some code that is inefficient. Use 'soft power' language to suggest a refactor during a code review without being demotivating.",
    speaking: "Practice redirecting criticism constructively. A colleague says, 'This design is bad.' Respond in a way that validates their feeling but moves the conversation forward productively. e.g., 'I understand you're not happy with it. Could you tell me more about what specific aspects you're concerned about?'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [],
    compoundWords: [],
    didYouKnow: "In negotiations, asking 'How?' and 'What?' questions ('What are the main challenges here?') instead of 'Why?' questions ('Why did you do it that way?') can be more constructive. 'Why' can sound accusatory, while 'What' and 'How' are more collaborative and future-focused.",
    readingActivity: {
        title: "Reading: A Code Review Negotiation",
        text: "Alex: 'Thanks for the PR. The code works. I was just wondering, **do you think we could** use a 'map' function here instead of a 'for' loop? It might be a bit more readable.'\n\nBen: 'I used a 'for' loop because it's more performant in this specific case.'\n\nAlex: 'Ah, I see your point about performance. That's a valid concern. **How about we** add a short comment explaining why the 'for' loop was chosen? That way, we get the performance benefit and future developers will understand the decision.'\n\nBen: 'That's a good compromise. I can do that.'",
        comprehensionQuestions: [
            { question: "How does Alex first suggest the change?", answer: "With a polite, open-ended question: '...do you think we could use a 'map' function here...?'" },
            { question: "What is the final compromise?", answer: "To keep the 'for' loop for performance but add a comment to explain the decision." }
        ]
    },
    listeningActivity: {
        title: "Listening: A Planning Meeting",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l05_listening.mp3",
        transcript: "Manager: 'So we'll assign this task to you, David.'\nDavid: 'I understand this is a priority, but I already have a lot on my plate. I'd appreciate it if we could perhaps assign the documentation part to someone else. Would you mind if we explored that option?'",
        comprehensionQuestions: [
            { question: "What is David's concern?", answer: "That he already has too much work ('a lot on his plate')." },
            { question: "What polite phrases does he use to negotiate?", answer: "'I'd appreciate it if we could...' and 'Would you mind if we...?'" }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "A team lead giving feedback.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l05_accent_us.mp3",
        transcript: "That's a good start. Do you think we could maybe simplify this part a little? How about we try using the new library for this?"
      },
      {
        accent: "British English (UK)",
        speakerBio: "A colleague making a suggestion.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/cc_m02_l05_accent_uk.mp3",
        transcript: "I see your point, and it's a valid one. I was just wondering if it might be an idea to add a test case for this as well? Would you mind doing that?"
      }
    ],
    functionalChunks: {
        title: "Phrases for Micro-Negotiation",
        chunks: [
            { chunk: "Would you mind [verb]-ing...?", usage: "A very polite way to ask someone to do something." },
            { chunk: "Do you think we could try...?", usage: "To suggest an alternative collaboratively." },
            { chunk: "How about we [verb]...?", usage: "A common and soft way to make a suggestion." },
            { chunk: "I see your point, but have we considered...?", usage: "To validate someone's opinion before offering a different one." },
            { chunk: "I'd appreciate it if you could...", usage: "A slightly more formal way to make a polite request." }
        ]
    }
};