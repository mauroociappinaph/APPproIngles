import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Global Tech Networking",
    grammar: {
        title: "Networking Phrases & Small Talk",
        explanation: "Networking involves a specific set of phrases for introductions and 'small talk' (polite conversation about unimportant things) to build connections.\n\n- **Introductions**: 'Hi, I'm [Name]. I work as a [Role] at [Company].'\n- **Asking about them**: 'So, what do you do?', 'What brings you to this event?'\n- **Closing**: 'It was great to meet you. I'd love to connect on LinkedIn.'",
        examples: [
            "Hi, my name is Alex. It's great to be here. **What do you work on?**",
            "That sounds really interesting. **It was a pleasure talking to you.**",
            "Let's **keep in touch**. Here's my contact information."
        ],
        commonMistakes: [
            {
                incorrect: "What is your work?",
                correct: "What do you do? / What do you work on?",
                explanation: "'What is your work?' is not a natural question in English. 'What do you do?' is the most common and standard way to ask about someone's profession."
            },
            {
                incorrect: "It was a pleasure to know you.",
                correct: "It was a pleasure to meet you. / It was great talking to you.",
                explanation: "'To know someone' implies a deep, long-term relationship. When you meet someone for the first time at an event, the correct phrase is 'It was a pleasure to meet you'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "That sounds really interesting. ___ was a pleasure talking to you.",
            options: ["This", "It", "That"],
            answer: "It"
        }
    },
    vocabulary: [
        { item: "event", explanation: "A planned public or social occasion, like a conference or meetup.", example: "Are you going to the tech event next week?" },
        { item: "connect", explanation: "To establish a link or relationship with someone.", example: "Let's connect on LinkedIn after the event." },
        { item: "community", explanation: "(Recycled) A group of people with a shared interest, especially online.", example: "The open-source community is very welcoming." },
        { item: "forum", explanation: "An online discussion site.", example: "I asked for help on a developer forum." },
        { item: "contact", explanation: "A person you know, especially one who can help you professionally.", example: "I made some good contacts at the conference." },
        { item: "network", explanation: "A group of interconnected people; also the verb for building professional contacts.", example: "It's important to build your professional network." },
    ],
    scenario: "You are attending an online, international tech conference. Write a short, friendly message to post in the main event chat to introduce yourself and say what you're hoping to learn.",
    speaking: "Role-play: you are at a virtual tech meetup. An organizer puts you in a breakout room with one other person. Introduce yourself and start a conversation.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "run into", explanation: "To meet someone by chance.", example: "I ran into my old colleague at the conference." },
        { item: "catch up with", explanation: "To talk to someone you haven't seen for a while and find out what they have been doing.", example: "It was great to catch up with you." }
    ],
    compoundWords: [
        { item: "breakout room", explanation: "A separate virtual room for a small group of people during a larger online meeting.", example: "The host is opening the breakout rooms for a networking session." },
        { item: "ice breaker", explanation: "A question or activity to make people feel more comfortable when they first meet.", example: "The moderator started with a fun ice breaker question." }
    ],
    didYouKnow: "After a networking event, sending a brief, personalized connection request on LinkedIn is a powerful follow-up. Mention something specific you discussed, e.g., 'Hi [Name], it was great chatting with you about [Topic] at the [Event Name] yesterday. I'd love to connect.'",
    listeningActivity: {
        title: "Listening: A Networking Event",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m12_l03_listening.mp3",
        transcript: "Speaker A: 'Hi, I'm Sarah. I'm a frontend developer at TechCorp. What about you?'\nSpeaker B: 'Hey Sarah, I'm Ben. I'm a product manager. It's my first time at this event. So, what do you think of the keynote so far?'",
        comprehensionQuestions: [
            { question: "What is Sarah's job?", answer: "She is a frontend developer." },
            { question: "What does Ben ask Sarah to start a conversation?", answer: "He asks what she thinks of the keynote presentation." }
        ]
    },
    readingActivity: {
        title: "Reading: A LinkedIn Connection Request",
        text: "Hi Maria,\n\nIt was great to meet you at the 'Future of Frontend' conference yesterday. I really enjoyed our conversation about state management libraries.\n\nYour insights on the challenges of large-scale applications were really interesting. I'd love to stay in touch and continue the conversation.\n\nLet's connect!\n\nBest,\nAlex",
        comprehensionQuestions: [
            { question: "Where did Alex and Maria meet?", answer: "At the 'Future of Frontend' conference." },
            { question: "What specific topic from their conversation did Alex mention?", answer: "State management libraries and the challenges of large-scale applications." }
        ]
    }
};