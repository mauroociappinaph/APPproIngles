import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Repairing Misunderstandings",
    grammar: {
        title: "Clarification Questions",
        explanation: "Use specific question forms to repair communication breakdowns politely.\n\n- **Requesting Repetition**: 'Sorry, could you say that again?', 'I didn't quite catch that.'\n- **Checking Meaning**: 'If I understand correctly, you're saying that...', 'So, you mean we should...?', 'When you say [X], what do you mean exactly?'\n- **Polite Interruption**: 'Sorry to interrupt, but could I just clarify something?'",
        examples: ["**Sorry, I missed the last part.** Could you repeat the deadline date?", "**If I'm hearing you correctly**, the problem is with the database, not the API.", "**Just to be clear**, are we talking about the staging or the production environment?"],
        commonMistakes: [
            {
                incorrect: "What you mean?",
                correct: "What do you mean?",
                explanation: "This is a very common mistake. A direct question in English requires an auxiliary verb like 'do' or 'did' before the subject."
            },
            {
                incorrect: "I don't understand. Explain again.",
                correct: "Sorry, I'm not sure I follow. Could you please explain that in another way?",
                explanation: "Direct commands like 'Explain again' can sound rude. It's much more polite to use softening phrases ('I'm not sure I follow') and polite requests ('Could you please...')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ I'm hearing you correctly, the problem is with the database, not the API.",
            options: ["When", "If", "Because"],
            answer: "If"
        }
    },
    vocabulary: [
        { item: "clarification", explanation: "The act of making something clearer and easier to understand.", example: "I need some clarification on the requirements." },
        { item: "misunderstanding", explanation: "A failure to understand something correctly.", example: "There was a misunderstanding about the meeting time." },
        { item: "rephrase", explanation: "To express an idea in a different way, often for clarity.", example: "Let me rephrase my question." },
        { item: "on the same page", explanation: "(Idiom) To have a shared understanding.", example: "Let's have a quick meeting to make sure we're all on the same page." }
    ],
    scenario: "In a virtual meeting, a colleague from another country says something you don't understand. Practice politely interrupting and asking for clarification.",
    speaking: "Your team lead says, 'We need to sunset the old monolith.' Use a clarification question to understand what 'sunset' means in this context.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "go over", explanation: "To review or check something.", example: "Can we go over the plan one more time?" },
        { item: "clear up", explanation: "To resolve a confusion or misunderstanding.", example: "Thanks for clearing that up; I understand now." }
    ],
    didYouKnow: "The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. communication breakdown",
            { chunk: "Could you run that by me one more time?", usage: "A slightly more informal way to ask for repetition." },
            { chunk: "So, just to confirm my understanding...", usage: "To paraphrase what you heard and check if you are correct." },
            { chunk: "I think we might be talking about different things.", usage: "To point out a potential source of misunderstanding." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Karen, Developer from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m13_l02_accent_us.mp3",
        transcript: "Sorry, I didn't quite catch that. Could you say it again? So, if I understand correctly, you want me to rephrase the error message?"
      },
      {
        accent: "British English (London)",
        speakerBio: "Raj, Product Owner from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m13_l02_accent_uk.mp3",
        transcript: "Apologies for interrupting, but could I ask for some clarification? I think there's been a slight misunderstanding about the scope."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Ingrid, QA Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m13_l02_accent_de.mp3",
        transcript: "So, you mean I should test the other thing? Can you rephrase the instructions? I want to be sure we are on the same page."
      }
    ],
    readingActivity: {
        title: "Reading: Clearing Up a Misunderstanding",
        text: "Manager (from USA): 'Okay team, let's table this discussion on the new feature.'\n\nDeveloper (from UK): 'Right, let's discuss it now. I think...'\n\nManager: 'Sorry to interrupt. I think there might be a misunderstanding. When I say 'table the discussion', I mean we should postpone it and talk about it later.'\n\nDeveloper: 'Oh, I see! In British English, it means the opposite. Thanks for the clarification. So, you mean we should focus on the bug fixes now?'\n\nManager: 'Exactly. Let's make sure we're on the same page.'",
        comprehensionQuestions: [
            { question: "What was the initial misunderstanding?", answer: "The meaning of the phrase 'to table a discussion', which is different in American and British English." },
            { question: "How does the manager politely correct the developer?", answer: "He says 'Sorry to interrupt. I think there might be a misunderstanding' and then explains what he meant." }
        ]
    }
};