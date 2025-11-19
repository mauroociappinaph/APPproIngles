import { Lesson } from '@/types';

export const lesson02: Lesson = {
    title: "OSS Stewardship & Governance",
    grammar: {
        title: "Language of Evangelism & Community Building",
        explanation: "Championing an OSS project requires 'evangelism'—persuading and inspiring others to adopt and contribute. This language is passionate, inclusive, and vision-driven.\n\n- **Inclusive Language**: 'we', 'our community', 'join us'.\n- **Visionary Statements**: 'We are building the next generation of...'\n- **Call for Contribution**: 'We welcome contributions of all kinds.'",
        examples: [
            "**Join our community** of developers who are passionate about building a faster web.",
            "Our vision is to create a **truly open and accessible** platform for everyone.",
            "Whether you're a seasoned developer or just starting out, **there's a place for you to contribute**."
        ],
        commonMistakes: [
            {
                incorrect: "Ineffective: 'You can contribute to our project.'",
                correct: "More Effective: 'Join our community of developers who are passionate about building a faster web.'",
                explanation: "Community-building language uses inclusive pronouns ('we', 'our') and direct, inspiring invitations ('Join us...') to create a sense of belonging."
            },
            {
                incorrect: "Ineffective: 'The project's goal is to be open.'",
                correct: "More Effective: 'Our vision is to create a truly open and accessible platform for everyone.'",
                explanation: "Evangelism requires passionate, visionary language that inspires people to join a cause, not just use a tool. Frame goals as a shared vision."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To build a strong open-source community, you should use ___ language.",
            options: ["exclusive", "inclusive", "passive"],
            answer: "inclusive"
        }
    },
    vocabulary: [
        { item: "OSS stewardship", explanation: "The responsible overseeing and management of an open-source project to ensure its long-term health and success.", example: "Good OSS stewardship involves balancing community needs with a clear technical vision." },
        { item: "governance model", explanation: "The framework of rules, roles, and procedures for how an OSS project is managed and makes decisions.", example: "The project has a clear governance model with a technical steering committee." },
        { item: "maintainership", explanation: "The role and responsibilities of a project maintainer, who is a key decision-maker.", example: "Taking on maintainership is a significant time commitment." },
        { item: "ecosystem health", explanation: "The overall vitality of an open-source project, including contributor activity, user adoption, and community engagement.", example: "We monitor ecosystem health through various metrics." },
        { item: "stewardship", explanation: "(Recycled) The responsible overseeing and protection of something.", example: "The foundation provides stewardship for the project." },
        { item: "evangelism", explanation: "(Recycled) The passionate advocacy of a particular technology.", example: "Developer evangelism is a key part of our growth strategy." }
    ],
    scenario: "You are the leader of a popular open-source project. The project is growing fast and is experiencing some 'growing pains'. Write a blog post for the community outlining a new, more formal governance model to ensure the project's long-term ecosystem health.",
    speaking: "We believe in the power of open source. This project is not just about code; it's about building a community. To ensure our long-term health, we are introducing a formal governance model. We invite you to join us in shaping the future of this technology.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "rally around", explanation: "To come together in support of something.", example: "We need the community to rally around the development of version 2.0." },
    ],
    didYouKnow: "Open source software began with the GNU Project (1983) and the Free Software Foundation. The term 'open source' was coined in 1998 during the Netscape browser release. Open source software began with the GNU Project (1983) and the Free Software Foundation. The term 'open source' was coined in 1998 during the Netscape browser release. Open source software began with the GNU Project (1983) and the Free Software Foundation. The term 'open source' was coined in 1998 during the Netscape browser release. community management",
    ],
    functionalChunks: {
    title: ${chunksMatch[0].match(/title:s*"([^"]*)"/)[1] ? JSON.stringify(chunksMatch[0].match(/title:s*"([^"]*)"/)[1]) : '"Functional Chunks"'},
    chunks: [
                  {
          chunk: "set the agenda",
          usage: "To define the important topics for discussion."
        },        {
          chunk: "shape the narrative",
          usage: "To influence how a story or topic is perceived."
        },        {
          chunk: "champion collaboration",
          usage: "To publicly and strongly advocate for teamwork."
        },        {
          chunk: "build momentum",
          usage: "To create a growing sense of energy and progress around an initiative."
        },        {
          chunk: "align interests",
          usage: "To find common ground between different stakeholders."
        },]
  },
    readingActivity: {
        title: "Reading: An Open Source Project's Vision",
        text: "**Our Vision**\n\nWe are not just building a library; we are building a community. Our vision is to create the most performant and developer-friendly data visualization tool on the web, and to do it in a way that is open, collaborative, and inclusive.\n\nThis project belongs to all of us. Whether you're fixing a bug, writing documentation, or helping a new user in our Discord channel, every contribution matters.\n\nJoin us in building the next generation of data visualization. There is a place for you here. Let's create something amazing, together.",
        comprehensionQuestions: [
            { question: "What is the project's vision, besides building a tool?", answer: "To build a community that is open, collaborative, and inclusive." },
            { question: "What kind of inclusive language does the text use to encourage participation?", answer: "It uses phrases like 'we are building', 'our vision', 'this project belongs to all of us', 'join us', and 'let's create... together'." }
        ]
    }
};