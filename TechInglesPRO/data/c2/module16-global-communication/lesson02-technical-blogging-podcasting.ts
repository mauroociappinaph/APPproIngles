import { Lesson } from '../../../../types';

export const lesson02: Lesson = {
    title: "Technical Blogging & Podcasting",
    grammar: {
        title: "Narration, Explanation & Summaries",
        explanation: "Effective technical content uses a mix of styles: narrative language to engage the audience with stories, clear explanations for complex topics, and concise summaries to reinforce key takeaways.\n\n- **Narration**: 'I recently ran into a problem where...'\n- **Explanation**: 'The reason this works is because...'\n- **Summary**: 'So, to sum up, the three main points are...'",
        examples: [
            "In this blog post, **I'm going to tell you the story** of a bug that took me three days to solve.",
            "To understand this concept, **you first need to know** how a database index works.",
            "**The key takeaway is this**: always validate your inputs."
        ],
        commonMistakes: [
            {
                incorrect: "Ineffective Intro: 'This blog post will explain state management.'",
                correct: "More Effective Intro: 'I spent three days debugging an issue that came down to one line of code. This blog post is the story of that bug, and what it taught me about state management.'",
                explanation: "An effective blog post or podcast hooks the audience with a personal story, a bold claim, or a relatable problem, rather than a simple statement of the topic."
            },
            {
                incorrect: "Ineffective Summary: 'To summarize, we discussed state, props, and context.'",
                correct: "More Effective Summary: 'So, the key takeaway is this: state is local, and you should only lift it when absolutely necessary.'",
                explanation: "A summary shouldn't just be a list of topics. It should reinforce the single most important, actionable message you want the audience to remember."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "What is the most important, actionable message you want your audience to remember?",
            options: ["The narration", "The key takeaway", "The explanation"],
            answer: "The key takeaway"
        }
    },
    vocabulary: [
        { item: "blog", explanation: "A regularly updated website or web page, typically one run by an individual or small group, that is written in an informal or conversational style.", example: "I read a great tech blog about performance optimization." },
        { item: "podcast", explanation: "A digital audio file made available on the Internet for downloading to a computer or mobile device.", example: "He co-hosts a weekly podcast about software development." },
        { item: "episode", explanation: "A single event or programme in a series, such as a podcast or TV show.", example: "In the latest episode, they interviewed a famous open-source contributor." },
        { item: "explanation", explanation: "A statement or account that makes something clear.", example: "Your explanation of recursion was the clearest I've ever heard." },
        { item: "audience", explanation: "(Recycled) The assembled spectators or listeners at a public event.", example: "It's important to know your target audience before you start writing." },
        { item: "subscribe", explanation: "To arrange to receive something regularly, such as a newsletter or podcast.", example: "Don't forget to subscribe to our channel for more content." },
    ],
    scenario: "You have discovered a new, more efficient way to handle asynchronous operations in JavaScript. Write an outline for a blog post or a script for a 3-minute podcast episode to share your discovery with the international developer community.",
    speaking: "Practice the introduction for your podcast episode. 'Welcome to 'The Code Chronicle', the podcast for pragmatic developers. I'm your host, [Your Name]. In today's episode, we're going to dive deep into a topic that many of you have asked about: [Topic]. I'll start with a brief explanation, then share three practical tips you can use in your projects today. Don't forget to subscribe!'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "dive into", explanation: "(Recycled) To start discussing a subject in detail.", example: "Let's dive into the main topic of today's episode." },
        { item: "sum up", explanation: "(Recycled) To summarize the main points.", example: "To sum up, these are the three things you need to remember." }
    ],
    compoundWords: [
        { item: "target audience", explanation: "(Recycled) The specific group of people you want to reach with your content.", example: "My target audience is junior to mid-level developers." },
        { item: "content creation", explanation: "The process of generating material for any media.", example: "Content creation is a great way to build your personal brand." }
    ],
    didYouKnow: "Many successful tech bloggers and podcasters follow the 'teach everything you know' principle. By sharing their learning process publicly, they not only help others but also solidify their own understanding and build a reputation as an expert.",
    readingActivity: {
        title: "Reading: A Tech Blog Introduction",
        text: "**Title: You're Probably Using Async/Await Wrong. Here's Why.**\n\nI recently ran into a bug that crashed our entire server. After two days of debugging, I found the cause: a single line of misunderstood async/await code. It's a common mistake I see everywhere, and it can have disastrous consequences.\n\nIn this blog post, I'm going to tell you the story of that bug. First, I'll explain the common misunderstanding of how the event loop works with async/await. Then, I'll show you the simple pattern to avoid this problem forever. The key takeaway is that 'await' is not just about waiting; it's about how you manage the entire call stack.",
        comprehensionQuestions: [
            { question: "What is the 'hook' the author uses to get the reader's attention?", answer: "A personal story about a bug that crashed a server and a controversial title." },
            { question: "What is the key takeaway the author promises to explain?", answer: "That 'await' is not just about waiting, but about managing the call stack." }
        ]
    }
};