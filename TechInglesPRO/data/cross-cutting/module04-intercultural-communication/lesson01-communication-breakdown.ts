import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Communication Breakdown & Repair",
    grammar: {
        title: "Softening Language",
        explanation: "When addressing a communication problem, use soft language to avoid blaming others. This creates a collaborative atmosphere for finding a solution.\n\n- **Use 'we' instead of 'you'**: 'It seems we have a misunderstanding' instead of 'You misunderstood me.'\n- **Use tentative verbs**: 'It seems...', 'It appears...', 'I might be wrong, but...'\n- **Focus on the shared goal**: 'To make sure we're aligned, let's clarify...'",
        examples: [
            "**It seems like** we might be on different pages.",
            "**I might be misunderstanding**, but my impression was that...",
            "**To ensure we're aligned**, could we quickly recap the next steps?"
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ we have a misunderstanding.",
            options: ["I think", "It seems", "You created"],
            answer: "It seems"
        }
    },
    vocabulary: [
        { item: "misunderstanding", explanation: "A failure to understand something correctly.", example: "There was a misunderstanding about the deadline." },
        { item: "clarification", explanation: "The act of making something clearer.", example: "I need some clarification on this point." },
        { item: "alignment", explanation: "A state of agreement or cooperation.", example: "Let's have a quick call to ensure alignment." },
        { item: "on the same page", explanation: "(Idiom) To have a shared understanding.", example: "Are we all on the same page about the new plan?" }
    ],
    scenario: "A colleague seems confused about your instructions for a task. Practice using softening language to address the potential misunderstanding and clarify the steps.",
    speaking: "I think there might be a misunderstanding about the task. To make sure we're aligned, could we quickly go over the requirements together?",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "clear up", explanation: "To resolve a confusion.", example: "Thanks for clearing that up for me." },
        { item: "go over", explanation: "To review something.", example: "Let's go over the details one more time." },
        { item: "smooth over", explanation: "To make a problem or disagreement less serious.", example: "He tried to smooth over the disagreement with a joke." }
    ],
    compoundWords: [
        { item: "communication breakdown", explanation: "A failure to exchange information, resulting in a lack of understanding.", example: "We need to improve our processes to avoid a communication breakdown." }
    ],
    didYouKnow: "In communication theory, 'noise' refers to anything that interferes with the message. This can be literal noise (like a bad connection) or figurative noise (like cultural differences or using unclear jargon). A good communicator's job is to reduce noise.",
    functionalChunks: {
    title: ${chunksMatch[0].match(/title:s*"([^"]*)"/)[1] ? JSON.stringify(chunksMatch[0].match(/title:s*"([^"]*)"/)[1]) : '"Functional Chunks"'},
    chunks: [
                    {
          chunk: "I think we might be talking past each other.",
          usage: "A polite way to point out a communication issue."
        },        {
          chunk: "Let me try to rephrase that.",
          usage: "To offer a different explanation from your side."
        },        {
          chunk: "So, if I'm understanding you correctly...",
          usage: "To check your understanding by paraphrasing."
        },        {
          chunk: "What I'm hearing is... Is that right?",
          usage: "Another way to confirm your understanding."
        },]
  }
};