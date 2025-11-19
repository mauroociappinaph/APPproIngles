import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Making Suggestions",
    grammar: {
        title: "Modals (should, could)",
        explanation: "**should**: for giving advice or strong recommendations ('You **should** add comments to your code.').\n**could**: for making softer suggestions or talking about possibilities ('We **could** use a different library.').",
        examples: ["We **should** improve our test coverage.", "You **could** try clearing the cache.", "I think we **should** discuss this with the team."],
        commonMistakes: [
            {
                incorrect: "You should to add comments.",
                correct: "You should add comments.",
                explanation: "After modal verbs like 'should' and 'could', always use the base form of the verb without 'to'."
            },
            {
                incorrect: "We can to use a different library.",
                correct: "We could use a different library.",
                explanation: "'Can' is for ability. For making a suggestion or talking about a possibility, 'could' is more appropriate and polite."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "I think we ___ discuss this with the team.",
            options: ["could to", "should to", "should"],
            answer: "should"
        }
    },
    vocabulary: [
        { item: "suggestion", explanation: "An idea or plan proposed for consideration.", example: "I have a suggestion to improve the performance.", pronunciation: "/səˈdʒɛstʃən/" },
        { item: "improvement", explanation: "Making something better.", example: "This change is a big improvement.", pronunciation: "/ɪmˈpruːvmənt/" },
        { item: "change", explanation: "A modification or alteration.", example: "I need to make a change to the configuration file." },
        { item: "approach", explanation: "A way of dealing with a situation or problem.", example: "Let's try a different approach.", pronunciation: "/əˈproʊtʃ/" },
        { item: "alternative", explanation: "Another possibility or option.", example: "Do you have an alternative solution?", pronunciation: "/ɔːlˈtɜːrnətɪv/" },
    ],
    scenario: "Leaving constructive comments in a code review.",
    speaking: "This looks good, but maybe you could add a comment to explain this function. Also, we should add a test case for this.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "point out", explanation: "To draw attention to something.", example: "He pointed out a mistake in my code." },
        { item: "come up with", explanation: "To think of an idea or solution.", example: "She came up with a great idea for the new feature." },
        { item: "think over", explanation: "To consider something carefully.", example: "Let me think over your suggestion." },
    ],
    compoundWords: [
        { item: "pull request", explanation: "Also called a PR. It is where code changes are proposed and reviewed.", example: "I left some comments on your pull request." },
        { item: "code quality", explanation: "A measure of how good, maintainable, and readable the code is.", example: "We use linters to maintain our code quality." }
    ],
    didYouKnow: "In GitHub, you can make a 'suggestion' directly in a pull request review. This allows you to propose a specific change to a line of code. The author of the pull request can then accept your suggestion with a single click, which automatically commits the change. It's a very efficient way to collaborate.",
    functionalChunks: {
        title: "Making Suggestions",
        chunks: [
            { chunk: "I have a suggestion...", usage: "A simple and direct way to start proposing an idea." },
            { chunk: "Why don't we [verb]...?", usage: "A common way to suggest a group action (e.g., 'Why don't we refactor this?')." },
            { chunk: "How about [verb]-ing...?", usage: "A common way to suggest an action (e.g., 'How about adding a comment?')." },
            { chunk: "Maybe we could...", usage: "A soft, polite way to propose something." },
            { chunk: "The function name is a bit general.", usage: "A polite way to give feedback that something is not specific enough." },
            { chunk: "I think we should...", usage: "A direct but polite way to give a recommendation." },
            { chunk: "What if we...?", usage: "To propose an alternative or a new idea for consideration." }
        ]
    },
    readingActivity: {
        title: "Reading: Code Review Dialogue",
        text: "Alex: Hi Maria, I'm looking at your pull request. The code works well!\n\nMaria: Great! Thanks for checking it, Alex.\n\nAlex: I have a suggestion. The function name 'getData()' is a bit general. **What if we** rename it to 'getUserData()' to be more specific?\n\nMaria: That's a good idea. It's more clear.\n\nAlex: Also, **I think we should** add a comment explaining the logic. It's a little complex.\n\nMaria: You're right. **How about adding** a short comment above the function? I can do that now.\n\nAlex: Perfect. With those changes, the code quality will be even better.",
        comprehensionQuestions: [
            { question: "What was Alex's first suggestion?", answer: "He suggested renaming the function from 'getData()' to 'getUserData()'." },
            { question: "What did Maria suggest doing?", answer: "She suggested adding a short comment above the function." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Maria, Senior Developer from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m06_l02_accent_us.mp3",
        transcript: "This looks pretty good. Maybe we could add another test case, though. What if we test it with an empty string?"
      },
      {
        accent: "British English (London)",
        speakerBio: "Richard, Tech Lead from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m06_l02_accent_uk.mp3",
        transcript: "I have a suggestion. I think we should probably use a different library for this. The current one seems a bit slow."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Helga, Developer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m06_l02_accent_de.mp3",
        transcript: "How about we change the variable name? I think we should make it more descriptive for better code quality."
      }
    ]
};