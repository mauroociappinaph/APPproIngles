import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Presenting Your Work",
    grammar: {
        title: "Present Perfect",
        explanation: "Used to talk about past actions that have a connection to the present. Often used for recent achievements or experiences. Structure: have/has + [past participle verb].",
        examples: ["I **have finished** the feature.", "She **has deployed** the changes to the staging server.", "We **have improved** the performance by 20%."],
        commonMistakes: [
            {
                incorrect: "I have finished the feature yesterday.",
                correct: "I finished the feature yesterday.",
                explanation: "Do not use the Present Perfect with a specific finished time in the past (like 'yesterday' or 'last week'). Use the Past Simple instead."
            },
            {
                incorrect: "She has deploy the changes.",
                correct: "She has deployed the changes.",
                explanation: "The Present Perfect requires the past participle form of the verb (e.g., deployed, finished, improved), not the base form."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "I ___ the feature.",
            options: ["have finished", "finished", "did finish"],
            answer: "have finished"
        }
    },
    vocabulary: [
        { item: "show and tell", explanation: "An informal meeting where team members show what they have been working on.", example: "We have our team's show and tell every Friday." },
        { item: "code snippet", explanation: "A small, reusable piece of code.", example: "I found a useful code snippet on Stack Overflow." },
        { item: "release", explanation: "A new version of software made available to users.", example: "We are preparing for the next release.", pronunciation: "/rɪˈliːs/" },
        { item: "demo", explanation: "A demonstration of a product or feature.", example: "I'm preparing a demo for the stakeholders." },
        { item: "key takeaway", explanation: "The most important point or message to remember.", example: "The key takeaway is that we need to improve performance." },
        { item: "staging environment", explanation: "A server environment that is a copy of production, used for final testing before release.", example: "The changes have been deployed to the staging environment for the demo.", pronunciation: "/ˈsteɪdʒɪŋ ɪnˈvaɪrənmənt/" },
        { item: "stakeholder", explanation: "A person with an interest or concern in a project, like a manager, client, or executive.", example: "We need to present the demo to the stakeholders.", pronunciation: "/ˈsteɪkˌhoʊldər/" },
    ],
    scenario: "Demonstrating your work in a 'sprint review' or 'show and tell'.",
    speaking: "In this sprint, I've implemented the new login page. As you can see, I have also added password validation.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "walk through", explanation: "To explain or demonstrate something step-by-step.", example: "Let me walk you through the new feature." },
        { item: "go over", explanation: "To review or examine something.", example: "Let's go over the requirements again." },
        { item: "end up", explanation: "To reach a final state or place, often unexpectedly.", example: "We ended up using a different library because the first one had too many bugs." }
    ],
    compoundWords: [],
    didYouKnow: "In software development, a 'demo' often happens in a 'staging' or 'test' environment. This is a copy of the production environment where new code can be tested safely before it is released to real users. This allows the team to 'show' their work without the 'tell' having to be 'oops, I broke the website'.",
    readingActivity: {
      title: "Reading: A 'Show and Tell' Script",
      text: "Hi everyone, and welcome to our weekly show and tell. \n\nThis week, I have finished the new user profile page. As you can see in this demo, I have implemented the 'edit profile' functionality. The user can now update their name and profile picture. \n\nI have also connected the page to the new API. This has improved the loading speed by about 50%. The key takeaway from this work is that the new API is much more efficient. I haven't finished the 'change password' feature yet, but I will work on that next sprint. \n\nThat's my update. Any questions?",
      comprehensionQuestions: [
        { question: "What feature has the developer finished?", answer: "The 'edit profile' functionality on the new user profile page." },
        { question: "What is the key takeaway the developer mentions?", answer: "That the new API is much more efficient." }
      ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Stacy, Product Manager from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l02_accent_us.mp3",
        transcript: "Okay everyone, for this week's demo, I'm gonna walk you through the new feature. I've finished the main part, and I've also improved the performance."
      },
      {
        accent: "British English (London)",
        speakerBio: "Paul, Developer from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l02_accent_uk.mp3",
        transcript: "Right, for my update. I've finished the task. Let me just show you what I've done. As you can see, I have deployed the changes to the test server."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Wolfgang, Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l02_accent_de.mp3",
        transcript: "So, here is the demo. I have implemented the button and I have connected it to the API. The key takeaway is that it is now much faster."
      }
    ]
};