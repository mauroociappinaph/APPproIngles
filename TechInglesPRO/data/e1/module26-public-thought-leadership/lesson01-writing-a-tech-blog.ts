import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "Public Thought Leadership & Communication",
    grammar: {
        title: "Structures for Argumentation & Thought Leadership",
        explanation: "To establish thought leadership, structure your arguments persuasively. Use formal structures to introduce trends, emphasize needs, and frame your narrative effectively.\n\n- **Introducing Trends**: 'What emerges from this trend is a clear need for...'\n- **Emphasis with Clefts**: 'It is by fostering collaboration that we can...'\n- **Narrative Framing**: Start with a relatable problem or a bold statement to create a memorable hook.",
        examples: [
            "**What emerges from this trend is a clear need for** industry-wide best practices in AI ethics.",
            "**It is only by embracing open standards that** we can ensure true interoperability.",
            "You're probably managing your application's state wrong. This post will show you a better way."
        ],
        commonMistakes: [
            {
                incorrect: "It is by fostering collaboration where we can achieve our goals.",
                correct: "It is by fostering collaboration that we can achieve our goals.",
                explanation: "The correct structure for this type of emphatic cleft sentence is 'It is [X] that...'. 'Where' is not used in this construction."
            },
            {
                incorrect: "What emerges from this trend is we need new practices.",
                correct: "What emerges from this trend is a clear need for new practices.",
                explanation: "For a more formal and parallel structure, the clause 'What emerges is...' should be followed by a noun phrase ('a clear need') rather than another clause ('we need')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Which structure is a 'cleft sentence' used for emphasis?",
            options: ["'It is by [X] that we can [Y].'", "'We can achieve [Y] by doing [X].'", "'In order to achieve [Y], we must do [X].'"],
            answer: "'It is by [X] that we can [Y].'"
        }
    },
    vocabulary: [
        { item: "thought leader", explanation: "An individual or firm that is recognized as an authority in a specialized field.", example: "He is a recognized thought leader in the DevOps community." },
        { item: "narrative framing", explanation: "The act of structuring a story or argument to influence perception.", example: "Effective narrative framing was key to the product's successful launch." },
        { item: "benchmarking", explanation: "The process of comparing your processes and performance metrics to industry bests or best practices from other companies.", example: "Benchmarking against our competitors revealed a gap in our mobile performance." },
        { item: "best practices", explanation: "Commercial or professional procedures that are accepted or prescribed as being correct or most effective.", example: "This article aims to define the best practices for modern web development." },
        { item: "insights", explanation: "A deep understanding of a person, thing, or complex situation.", example: "The data analysis provided valuable insights into user behavior." },
        { item: "industry trends", explanation: "The general direction in which an industry is developing or changing.", example: "Staying up-to-date with industry trends is crucial for any thought leader." },
        { item: "memorable hook", explanation: "An opening to a presentation or article that grabs the audience's attention.", example: "A controversial statement can be a memorable hook." },
        { item: "call to action", explanation: "(Recycled) An instruction to the audience designed to provoke an immediate response.", example: "The blog post ended with a strong call to action to join the open-source project." }
    ],
    scenario: "You have discovered a novel technique for performance optimization. Write the introduction for a blog post about it, including a strong hook and framing it in the context of current industry trends.",
    speaking: "Let me pitch you a blog post idea. The title is: 'The End of DevOps as We Know It'. The hook is a story about a major outage. My thesis is that what emerges from current trends is a need for a new role: the AI Operations Engineer.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "dive into", explanation: "To start doing something in a very focused way.", example: "In this section, we'll dive into the benchmarking data." },
        { item: "boil down to", explanation: "To have something as a main or essential part.", example: "It all boils down to a simple principle: prioritize the user." }
    ],
    compoundWords: [
        { item: "target audience", explanation: "The particular group of people that a piece of writing or presentation is intended for.", example: "My target audience for this post is senior architects and tech leads." },
    ],
    didYouKnow: "A popular strategy for creating influential blog posts is the 'Skyscraper Technique'. The idea is to find the best existing article on a topic (the 'skyscraper'), and then write a new one that is significantly better, more comprehensive, and more up-to-date, effectively building a taller skyscraper.",
    readingActivity: {
        title: "Reading: A Tech Blog Post Introduction",
        text: "**Title: Stop Writing Dead Code: An Argument for Proactive Deprecation**\n\nEvery codebase is a graveyard. It's filled with forgotten features, old experiments, and zombie code that no one dares to touch. We treat code as an asset, but what if it's a liability? This is the memorable hook to get you thinking.\n\nMy argument is simple. What emerges from the trend of ever-growing codebases is a clear need for a new engineering discipline: proactive deprecation. It is only by systematically removing old code that we can maintain our velocity and reduce complexity. This post will lay out a practical framework for doing just that.",
        comprehensionQuestions: [
            { question: "What is the 'memorable hook' the author uses in the introduction?", answer: "Comparing a codebase to a graveyard and questioning if code is a liability, not an asset." },
            { question: "What is the main argument or thesis of the blog post?", answer: "That there is a need for a new discipline of 'proactive deprecation' to maintain velocity and reduce complexity." }
        ]
    }
};