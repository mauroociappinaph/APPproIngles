import { Lesson } from '../../../../types';

export const lesson02: Lesson = {
    title: "High-Impact Keynotes & Panels",
    grammar: {
        title: "Rhetorical Questions & Persuasive Openings/Closings",
        explanation: "A keynote is a performance designed to set the tone of an event. Use rhetorical questions to engage the audience and carefully crafted opening and closing remarks to make your message memorable and impactful.",
        examples: [
            "**Opening**: 'Let us seize this pivotal moment to shape the future of technology.'",
            "**Rhetorical Question**: 'How can we ensure that the next wave of innovation is both powerful and responsible?'",
            "**Closing**: 'The future is not something we enter. It is something we create. Let's create it together. Thank you.'"
        ],
        commonMistakes: [
            {
                incorrect: "Ineffective: 'Should we ensure innovation is responsible?'",
                correct: "More Effective: 'How can we ensure that the next wave of innovation is both powerful and responsible?'",
                explanation: "A simple yes/no question can fall flat. An open-ended rhetorical question is more thought-provoking and engaging for a large audience."
            },
            {
                incorrect: "Ineffective: 'Thank you. That is the end of my presentation.'",
                correct: "More Effective: 'The future is not something we enter. It is something we create. Let's create it together. Thank you.'",
                explanation: "A keynote should end with an inspiring, memorable statement or a clear call to action, not just a simple closing. The final words are the most important."
            }
        ]
    },
    vocabulary: [
        { item: "keynote", explanation: "(Recycled) The main, theme-setting speech at a conference.", example: "She was invited to deliver the keynote at the international conference." },
        { item: "audience engagement", explanation: "The degree of attention, interest, and participation of an audience.", example: "Interactive polls are a great tool for audience engagement." },
        { item: "closing remarks", explanation: "The final statements made by a speaker to conclude their presentation.", example: "Her closing remarks were inspiring and received a standing ovation." },
        { item: "cross-industry panel", explanation: "A discussion involving experts from different industries to provide diverse perspectives.", example: "I'm moderating a cross-industry panel on the future of work." },
        { item: "stage presence", explanation: "The ability to command the attention of an audience with charisma and confidence.", example: "He has incredible stage presence." },
        { item: "pivotal", explanation: "Of crucial importance in relation to the development of something else.", example: "This is a pivotal moment for our industry." },
    ],
    scenario: "You are preparing a 15-minute keynote for a major tech conference. Outline the speech, identifying your central theme, your opening hook, and your final, powerful closing remarks.",
    speaking: "The central theme of my keynote will be 'The Human Side of Code'. My opening will be a rhetorical question: 'We write code for machines, but who do we really serve?'. My closing remarks will be a call to action for a more empathetic and human-centric approach to engineering.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "get across", explanation: "To successfully communicate an idea.", example: "What is the one single message you want to get across in your keynote?" },
        { item: "wrap up", explanation: "To finish or conclude something.", example: "To wrap up, I'd like to leave you with one final thought." }
    ],
    compoundWords: [
        { item: "standing ovation", explanation: "When the audience stands up to applaud, a sign of a highly successful presentation.", example: "His keynote received a standing ovation." },
    ],
    didYouKnow: "Steve Jobs was a master of the keynote. Two of his signature techniques were the 'rule of three' (presenting information in groups of three) and using slides with a single, powerful image or word instead of bullet points. This forced the audience to listen to him, the speaker, rather than read the screen.",
    readingActivity: {
        title: "Reading: A Keynote Outline",
        text: "**Title**: The Future is Composable\n\n**Opening Hook**: Start with a rhetorical question: 'What if building software was as easy as playing with Lego bricks?'\n\n**Main Argument (Rule of Three)**:\n1.  **The Problem**: Software development is still too complex and monolithic.\n2.  **The Shift**: The industry is moving towards a 'composable' architecture, with independent, reusable components.\n3.  **The Opportunity**: This is a pivotal moment. The companies that embrace this will build faster, more resilient, and more innovative products.\n\n**Closing Remarks**: 'The future is not about building monolithic applications. It's about composing elegant solutions. Let's start composing. Thank you.'",
        comprehensionQuestions: [
            { question: "What rhetorical device is used for the opening hook?", answer: "A rhetorical question." },
            { question: "What is the final, inspiring message of the closing remarks?", answer: "That the future is about 'composing' solutions, followed by the call to action 'Let's start composing'." }
        ]
    }
};