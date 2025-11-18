import { Lesson } from '../../../types';

export const lesson06: Lesson = {
    title: "The Software Development Lifecycle (SDLC)",
    grammar: {
        title: "Passive Voice for Processes",
        explanation: "The passive voice is very common for describing processes where the agent (who does the action) is not as important as the action itself. This is perfect for describing automated workflows like CI/CD.\n\nStructure: **[Object] + is/are + [past participle]**",
        examples: [
            "First, the code **is committed** to the repository.",
            "Then, automated tests **are run**.",
            "Finally, the new version **is deployed** to production."
        ],
        commonMistakes: [
            {
                incorrect: "The code commit to the repository.",
                correct: "The code is committed to the repository.",
                explanation: "When describing a process in the passive voice, you must include the verb 'to be' (is/are) before the past participle."
            },
            {
                incorrect: "Automated tests are ran.",
                correct: "Automated tests are run.",
                explanation: "The past participle of 'run' is 'run', not 'ran'. 'Ran' is the simple past tense."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Then, automated tests ___ run.",
            options: ["is", "are", "be"],
            answer: "are"
        }
    },
    vocabulary: [
        { item: "SDLC (Software Development Lifecycle)", explanation: "The process of planning, creating, testing, and deploying a software system.", example: "Our team follows an agile SDLC." },
        { item: "pipeline", explanation: "In DevOps, a set of automated processes that allow developers to compile, build, and deploy their code.", example: "The deployment failed in the last stage of the pipeline.", pronunciation: "/ˈpaɪplaɪn/" },
        { item: "automated", explanation: "(Adjective) Done by machines or computers, with little human intervention.", example: "We have a fully automated testing suite.", pronunciation: "/ˈɔːtəˌmeɪtɪd/" },
        { item: "CI (Continuous Integration)", explanation: "The practice of automatically merging code changes from multiple developers into a shared repository.", example: "CI helps us detect integration bugs early." },
        { item: "CD (Continuous Delivery/Deployment)", explanation: "The practice of automatically deploying code to a production or pre-production environment.", example: "With CD, we can release new features multiple times a day." },
        { item: "deployment", explanation: "(Recycled) The process of releasing software to users.", example: "The deployment to production is fully automated." },
        { item: "stand for", explanation: "(Phrasal verb) To be an abbreviation of or symbol for something.", example: "'CI' stands for 'Continuous Integration'." }
    ],
    scenario: "Describe your team's workflow from the moment code is written until it reaches the users, using SDLC terms.",
    speaking: "In our team, when a developer pushes new code, our CI pipeline is triggered. Automated tests are run, and if they pass, the code is automatically deployed to the staging server.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
      { item: "kick off", explanation: "(Informal) To start a process.", example: "Pushing code to the main branch will kick off the CI pipeline." },
      { item: "roll back", explanation: "(Recycled) To revert to a previous version.", example: "If the deployment fails, the pipeline will automatically roll back the changes." },
    ],
    compoundWords: [
        { item: "build process", explanation: "The series of steps that convert source code into an executable software.", example: "Our build process is managed by Jenkins." }
    ],
    didYouKnow: "A CI/CD pipeline is often visualized as a series of stages: Source -> Build -> Test -> Deploy. If any stage fails (e.g., a test fails), the pipeline stops, and the developer is notified. This prevents broken code from ever reaching users."
};
