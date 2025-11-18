import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "Checking for Understanding",
    grammar: {
        title: "Strategies for Verifying Comprehension",
        explanation: "It's the speaker's responsibility to ensure they are understood. Use these techniques to check for comprehension without being patronizing.\n\n- **Direct Questions**: 'Does that make sense?', 'Is that clear?'\n- **Indirect Questions**: 'What are your thoughts on that approach?', 'How do you see this fitting into your work?' (This encourages them to explain in their own words, which reveals their level of understanding).\n- **Using Tags**: Adding '..., right?' or '..., okay?' at the end of a sentence invites confirmation.",
        examples: ["So, the next step is to update the dependencies. **Does that make sense?**", "I'll handle the backend, and you'll work on the UI. **Are we on the same page?**", "After you get the API key, you should store it as an environment variable, **okay?**"],
        commonMistakes: [
            {
                incorrect: "You understand?",
                correct: "Does that make sense? / Do you have any questions?",
                explanation: "'You understand?' can sound confrontational or like you are questioning the listener's intelligence. It's much better to use a phrase that puts the focus on the clarity of your explanation ('Does that make sense?')."
            },
            {
                incorrect: "Is it clear, no?",
                correct: "Is that clear? / ..., right?",
                explanation: "Using 'no?' as a question tag is common in some languages, but it's not standard in English. Use a proper question tag ('..., isn't it?') or a simpler confirmation word like 'right?'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "So, the next step is to update the dependencies. ___ that make sense?",
            options: ["Do", "Is", "Does"],
            answer: "Does"
        }
    },
    vocabulary: [
        { item: "alignment", explanation: "A state of agreement or cooperation.", example: "We need to ensure alignment between the design and development teams." },
        { item: "feedback loop", explanation: "A process where the outputs of a system are used as inputs to the same system, used here to mean a cycle of communication and response.", example: "A good feedback loop prevents misunderstandings." },
        { item: "explicit", explanation: "Stated clearly and in detail, leaving no room for confusion or doubt.", example: "My instructions were explicit." },
        { item: "implicit", explanation: "Suggested though not directly expressed.", example: "There was an implicit agreement that he would handle the deployment." }
    ],
    scenario: "After explaining a multi-step process for a deployment, practice checking if a junior, non-native English-speaking colleague has understood the instructions.",
    speaking: "Explain a simple concept from this lesson (e.g., the importance of 'plain English') and then use a strategy to check if your conversation partner understood you.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "follow up", explanation: "To take further action connected with something that happened earlier.", example: "I'll follow up with an email summarizing what we discussed." },
        { item: "check in with", explanation: "To talk to someone to make sure they are okay or that everything is progressing as planned.", example: "Let's check in with the QA team to see if they have any questions." }
    ],
    didYouKnow: "The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. action plan",
            { chunk: "Just to be sure we're on the same page, could you summarize the next steps?", usage: "A very effective way to confirm understanding by asking for a summary." },
            { chunk: "Do you have any questions so far?", usage: "A simple, direct way to invite clarification questions." },
            { chunk: "I want to make sure I explained that clearly.", usage: "A polite way to frame the check, putting the responsibility on your explanation, not their understanding." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "David, Tech Lead from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m13_l03_accent_us.mp3",
        transcript: "So, first you fork the repo, then you create a branch. Does that make sense? What are your thoughts on that process?"
      },
      {
        accent: "British English (London)",
        speakerBio: "Emily, Manager from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m13_l03_accent_uk.mp3",
        transcript: "I want to make sure I explained that clearly. So, just to be sure we're on the same page, could you summarise the action plan for me?"
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Wolfgang, Senior Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m13_l03_accent_de.mp3",
        transcript: "The process is explicit. First you do step one, then step two. Is that clear? I will follow up with an email also."
      }
    ],
    readingActivity: {
        title: "Reading: Checking for Understanding",
        text: "Manager: '...so, the final step is to deploy to the staging environment. I want to make sure I explained that clearly. Does that make sense?'\n\nJunior Dev: 'I think so. So I run the script, and it deploys?'\n\nManager: 'Almost. You run the script with the '--staging' flag, okay? That's the important part.'\n\nJunior Dev: 'Ah, okay! Got it. So, run the script with the staging flag. Thanks.'\n\nManager: 'Great. Just to be sure we're on the same page, could you quickly summarize the whole process for me?'",
        comprehensionQuestions: [
            { question: "What phrase does the manager use to politely check for understanding the first time?", answer: "'I want to make sure I explained that clearly. Does that make sense?'" },
            { question: "What is the most effective way the manager checks for understanding at the end?", answer: "He asks the Junior Dev to summarize the whole process." }
        ]
    }
};