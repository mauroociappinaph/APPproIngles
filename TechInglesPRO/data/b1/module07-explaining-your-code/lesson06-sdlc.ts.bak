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
    didYouKnow: "A CI/CD pipeline is often visualized as a series of stages: Source -> Build -> Test -> Deploy. If any stage fails (e.g., a test fails), the pipeline stops, and the developer is notified. This prevents broken code from ever reaching users.",
    readingActivity: {
        title: "Reading: CI/CD Pipeline Overview",
        text: "Our CI/CD pipeline is a fully automated process.\n\n1.  A change **is pushed** to the code repository.\n2.  The CI pipeline **is kicked off** automatically.\n3.  The code **is built** into an application.\n4.  A series of automated tests **are run** against the build.\n5.  If all tests pass, the new version **is deployed** to the staging environment.",
        comprehensionQuestions: [
            { question: "What happens after a change is pushed to the repository?", answer: "The CI pipeline is kicked off automatically." },
            { question: "When is the new version deployed?", answer: "After all the automated tests pass." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (Seattle)",
        speakerBio: "Michelle, DevOps Engineer from Seattle",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l06_accent_us.mp3",
        transcript: "In our SDLC, once the code is committed, a new build is kicked off in the CI pipeline. Then it's deployed to staging."
      },
      {
        accent: "British English (London)",
        speakerBio: "Simon, Engineering Manager from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l06_accent_uk.mp3",
        transcript: "So, our process is that the code is reviewed, then it's merged, and then the CD pipeline is triggered. After that, it's deployed to production."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Ute, QA Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l06_accent_de.mp3",
        transcript: "Our pipeline is fully automated. First, the tests are run. If they are passed, the new code is deployed."
      }
    ]
};