import { Lesson } from '../../../../types';

export const lesson08: Lesson = {
    title: "Technical Debates & Argumentation",
    grammar: {
        title: "Structuring Arguments: Opinions & Contrast",
        explanation: "In technical debates, it's crucial to structure your arguments clearly. Use opinion clauses to state your position, and contrastive phrases to weigh pros and cons.\n\n- **Opinion Clauses**: 'In my opinion...', 'I believe that...', 'From my perspective...'\n- **Contrast**: 'On the one hand...', 'On the other hand...', 'While X is good, Y is better because...'",
        examples: [
            "**In my opinion**, a monolithic architecture is simpler for this project.",
            "**I believe that** the trade-offs of using microservices are not worth it for a small team.",
            "**While** REST is easier to implement, GraphQL **offers more flexibility** for the client."
        ],
        commonMistakes: [
            {
                incorrect: "For me, a monolithic architecture is simpler.",
                correct: "In my opinion, a monolithic architecture is simpler.",
                explanation: "While 'for me' is used to express personal feelings ('For me, this is difficult'), 'In my opinion' or 'From my perspective' are the standard phrases for stating a formal or professional opinion."
            },
            {
                incorrect: "While REST is easier to implement, but GraphQL offers more flexibility.",
                correct: "While REST is easier to implement, GraphQL offers more flexibility.",
                explanation: "'While' (or 'Although') is a connector that already introduces a contrast. You don't need to add a second connector like 'but'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ REST is easier to implement, GraphQL offers more flexibility for the client.",
            options: ["So", "Because", "While"],
            answer: "While"
        }
    },
    vocabulary: [
        { item: "argument", explanation: "A reason or set of reasons given in support of an idea, action or theory.", example: "My main argument is that this solution is more scalable." },
        { item: "opinion", explanation: "A view or judgment formed about something, not necessarily based on fact or knowledge.", example: "What's your opinion on this architectural decision?" },
        { item: "agree / disagree", explanation: "To have the same/different opinion as someone.", example: "I agree with your point about security, but I disagree about the performance impact." },
        { item: "architecture", explanation: "(Recycled) The fundamental organization of a system.", example: "We need to make a decision about the application's architecture." },
        { item: "decision", explanation: "A conclusion or resolution reached after consideration.", example: "This is a critical decision for the project's future." },
        { item: "trade-off", explanation: "(Recycled) A balance achieved between two desirable but incompatible features; a compromise.", example: "There is a trade-off between development speed and code quality." },
        { item: "risk analysis", explanation: "The process of identifying and analyzing potential issues that could negatively impact a project.", example: "We need to do a risk analysis of this approach." },
        { item: "pros and cons", explanation: "The advantages (pros) and disadvantages (cons) of something.", example: "Let's list the pros and cons of each framework before we decide.", pronunciation: "/ˌproʊz ənd ˈkɒnz/" },
        { item: "perspective", explanation: "A particular way of considering something; a point of view.", example: "From a maintenance perspective, the simpler solution is better.", pronunciation: "/pərˈspɛktɪv/" },
        { item: "desirable", explanation: "Wished for as being an attractive, useful, or necessary course of action.", example: "While faster performance is desirable, reliability is our top priority.", pronunciation: "/dɪˈzaɪərəbl/" },
        // FIX: Completed the vocabulary item which was causing a TypeScript error.
        { item: "gathering information", explanation: "The process of collecting data or facts before making a decision or starting a task.", example: "The first phase of the project is gathering information about user requirements." }
    ],
    scenario: "You are in a team meeting debating which database to use: a traditional SQL database or a NoSQL database. Use argumentation structures to state your opinion and contrast the pros and cons of each choice.",
    speaking: "From my perspective, a NoSQL database is the better choice for this project. While a SQL database offers strong consistency, which is a valid point, I believe the flexibility and scalability of a NoSQL solution are more important for our use case. The pros of flexibility outweigh the cons of eventual consistency.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "speak up", explanation: "To express your opinion openly, especially when others are silent.", example: "If you disagree with the proposal, it's important to speak up." },
        { item: "back up", explanation: "To support an argument with evidence or data.", example: "You need to back up your claims with performance benchmarks." },
        { item: "win over", explanation: "To persuade someone to agree with you.", example: "His data-driven argument eventually won me over." },
    ],
    compoundWords: [
        { item: "common ground", explanation: "A shared opinion or interest that can be the basis for an agreement.", example: "Let's find some common ground before we get into the details." },
        { item: "devil's advocate", explanation: "A person who expresses a contentious opinion in order to provoke debate or test the strength of the opposing arguments.", example: "Let me play devil's advocate for a moment. What if our data structure changes?" }
    ],
    didYouKnow: "A famous, and often humorous, 'holy war' in programming is the debate between using tabs or spaces for indentation. While it seems trivial, it highlights how developers can have strong opinions on practices that affect code readability and consistency. Most modern style guides now recommend spaces to ensure code looks the same on every computer.",
    functionalChunks: {
        title: "Functional Chunks: Structuring a Technical Argument",
        chunks: [
            { chunk: "From my perspective, the main advantage is...", usage: "To clearly state your opinion and its primary benefit." },
            { chunk: "I see your point about [topic], but have we considered...", usage: "To politely acknowledge a counter-argument before introducing your own point." },
            { chunk: "The trade-off we're making is between [X] and [Y].", usage: "To frame the decision as a choice between two competing values." },
            { chunk: "My primary concern with that approach is...", usage: "To politely state your main reservation about another idea." },
            { chunk: "To back that up, the data shows...", usage: "To introduce evidence to support your argument." }
        ]
    },
    readingActivity: {
      title: "Reading: An Architecture Debate on Slack",
      text: "Anna: In my opinion, we should use a monolithic architecture for the new project. It's much simpler to build and deploy for a small team like ours.\n\nBen: I see your point about simplicity, Anna. On the one hand, a monolith is faster to start. On the other hand, what happens when the team grows? I believe a microservices architecture, while more complex initially, is a better long-term decision because it's more scalable.\n\nAnna: That's a valid concern. But a microservices approach has its own risks, isn't it? The operational overhead is much higher. My argument is that we should prioritize speed for now.",
      comprehensionQuestions: [
        { question: "What is Anna's main argument for a monolith?", answer: "It is simpler and faster to build for a small team." },
        { question: "What is Ben's main argument for microservices?", answer: "It is more scalable and a better long-term decision." }
      ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "A developer in a debate.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m08_l08_accent_us.mp3",
        transcript: "From my perspective, this is a better solution. While your approach is simpler, my main concern is about scalability. This is a trade-off, I know."
      },
      {
        accent: "British English (London)",
        speakerBio: "A developer in a debate.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m08_l08_accent_uk.mp3",
        transcript: "I agree with your point about the budget, but I disagree that we should cut corners on testing. That's a risk I don't think we should take."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "A developer in a debate.",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m08_l08_accent_de.mp3",
        transcript: "In my opinion, we should use the other library. The pros are that it has better documentation, and the cons are that it is a little bit slower."
      }
    ]
};