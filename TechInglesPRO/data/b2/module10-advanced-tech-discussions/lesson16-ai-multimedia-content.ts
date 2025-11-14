import { Lesson } from '../../../../types';

export const lesson16: Lesson = {
    title: "AI Multimedia Content Creation",
    grammar: {
        title: "Explaining, Narrating & Instructing",
        explanation: "To create effective multimedia content, use clear instructional language (imperatives), narrative tenses to tell a story, and simple present to explain concepts.\n\n- **Instructions**: '**First**, generate the script. **Then**, record the audio.'\n- **Narration**: 'In this tutorial, we **will show** you how to...'\n- **Explanation**: 'This tool **helps** you edit videos faster.'",
        examples: [
            "**First**, you need to **generate** a script for the voiceover.",
            "In this video, I'm **going to explain** how to use the new feature.",
            "**Click** on the 'export' button to **save** your video."
        ],
        commonMistakes: [
            {
                incorrect: "First, you should to generate a script.",
                correct: "First, you should generate a script.",
                explanation: "After modal verbs like 'should', use the base form of the verb without 'to'. For simple instructions, 'First, generate a script' is even better."
            },
            {
                incorrect: "This tool is for help you edit videos.",
                correct: "This tool helps you edit videos.",
                explanation: "To describe the function of a tool, the Present Simple ('helps') is the most direct and natural form."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ on the 'export' button to save your video.",
            options: ["To click", "Clicking", "Click"],
            answer: "Click"
        }
    },
    vocabulary: [
        { item: "audio", explanation: "Sound, especially when recorded, transmitted, or reproduced.", example: "I will use an AI tool to generate the audio for my video." },
        { item: "video", explanation: "The recording, reproducing, or broadcasting of moving visual images.", example: "I need to edit the video to add subtitles." },
        { item: "edit", explanation: "To prepare written material for publication by correcting, condensing, or otherwise modifying it.", example: "Can you edit this script to make it more concise?" },
        { item: "script", explanation: "The written text of a play, film, or broadcast.", example: "I used an LLM to generate the first draft of the script." },
        { item: "explain", explanation: "(Recycled) To make an idea or situation clear to someone by describing it in more detail.", example: "The goal of this tutorial is to explain a complex topic." },
        { item: "generate", explanation: "To produce or create something.", example: "We can use AI to generate realistic voiceovers." },
    ],
    scenario: "You need to create a short audiovisual tutorial explaining a new software feature. Your task is to plan the process, from generating the script with an AI to recording and editing the final video.",
    speaking: "Role-play: Present your plan for a new educational video. 'First, I will generate a script that explains the process step-by-step. Then, I will use an AI voice to narrate the audio. Finally, I will edit the screen recording and add the audio track.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "put together", explanation: "To create something by joining or combining different parts.", example: "I need to put together a short presentation for the demo." },
        { item: "go over", explanation: "(Recycled) To review or check something.", example: "Let's go over the script one more time before we record." }
    ],
    compoundWords: [
        { item: "voice-over", explanation: "A piece of narration in a movie or broadcast, not accompanied by an image of the speaker.", example: "The AI-generated voice-over sounds very natural." },
        { item: "screen recording", explanation: "A digital recording of computer screen output, also known as a screencast.", example: "I'll make a screen recording to show the bug." }
    ],
    didYouKnow: "Many modern video editing tools now include AI features, such as automatically removing silences ('silent cutting'), generating subtitles, or even suggesting edits based on the content of the script.",
    readingActivity: {
        title: "Reading: Tutorial Video Script",
        text: "**Title**: How to Use the New 'Auto-Save' Feature\n\n**[Scene 1: Introduction]**\n(Screen recording shows the application's main dashboard)\n\n**Voice-over**: 'Hello everyone! In this short video, we **are going to show** you our new auto-save feature. This feature **helps** you avoid losing your work.'\n\n**[Scene 2: Instructions]**\n(Screen recording shows the user navigating to the settings menu)\n\n**Voice-over**: '**First**, go to the 'Settings' menu. **Then**, click on the 'Preferences' tab. **Finally**, make sure the 'Enable Auto-Save' checkbox is checked. It's that simple!'\n\n**[Scene 3: Conclusion]**\n(Screen recording shows the feature in action)\n\n**Voice-over**: 'Now, your work **will be saved** automatically every minute. We hope you enjoy this new improvement!'",
        comprehensionQuestions: [
            { question: "What is the main benefit of the auto-save feature?", answer: "It helps you avoid losing your work." },
            { question: "What is the final step to enable the feature?", answer: "Make sure the 'Enable Auto-Save' checkbox is checked." }
        ]
    }
};