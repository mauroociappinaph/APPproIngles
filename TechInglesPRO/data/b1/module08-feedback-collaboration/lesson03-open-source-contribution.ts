import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Contributing to Open Source",
    grammar: {
        title: "Making Polite Requests & Instructions",
        explanation: "When contributing to Open Source Software (OSS), communication is key. Use polite and indirect language to interact with maintainers. Frame your requests and instructions clearly but respectfully.\n\n- **Use modals**: 'Could you clarify...?', 'Would it be possible to...?'\n- **Use softening phrases**: 'I was wondering if...', 'Maybe we could...'\n- **Frame suggestions as questions**: 'Have you considered...?', 'What do you think about...?'",
        examples: [
            "**I was wondering if** you could provide more details on this issue.",
            "**Maybe we could** add a test case for this scenario.",
            "**What do you think about** updating the documentation as well?",
            "**Could you please** review my pull request when you have a moment?"
        ],
        commonMistakes: [
            {
                incorrect: "I want you to review my code.",
                correct: "Could you please review my pull request when you have a moment?",
                explanation: "Direct commands like 'I want you to...' can sound rude in a collaborative environment. Polite requests using modals like 'Could you please...' are the standard."
            },
            {
                incorrect: "Have you considered to add a test case?",
                correct: "Have you considered adding a test case?",
                explanation: "After the verb 'consider', you should use the gerund (-ing form) of the next verb, not the infinitive."
            }
        ]
    },
    vocabulary: [
        { item: "issue", explanation: "A ticket used to track a bug, a feature request, or another task within a project.", example: "I found a bug, so I'm going to open a new issue." },
        { item: "PR (Pull Request)", explanation: "A request to merge your code changes into the main repository.", example: "The maintainer left some comments on my PR." },
        { item: "repository", explanation: "(Recycled) A place where the project's code is stored, usually on GitHub.", example: "First, you need to fork the repository." },
        { item: "contribute", explanation: "To give your time or effort to help a project.", example: "I want to contribute to this project, but I don't know where to start." },
        { item: "label", explanation: "A tag used to categorize issues and PRs (e.g., 'bug', 'documentation', 'good first issue').", example: "Look for issues with the 'good first issue' label." },
        { item: "maintainer", explanation: "The person or team responsible for managing an open-source project.", example: "The maintainer reviewed and approved my changes." },
        { item: "fork", explanation: "A personal copy of a repository that you can freely experiment with.", example: "You need to fork the repo before you can make changes." },
        { item: "upstream", explanation: "In version control, 'upstream' refers to the original repository from which you created your fork.", example: "You should sync your fork with the upstream repository to get the latest changes." },
        { item: "typo / misspelled", explanation: "'Typo' is a small mistake in typed text. 'Misspelled' means a word is spelled incorrectly.", example: "I noticed a typo; the word 'dependency' is misspelled.", pronunciation: "/ˈtaɪpoʊ/ /mɪsˈspɛld/" },
        { item: "formatting", explanation: "The way in which text or code is arranged and organized.", example: "The code formatting doesn't follow the project's style guide.", pronunciation: "/ˈfɔːrmætɪŋ/" },
        { item: "notice", explanation: "(Verb) To see or become aware of something.", example: "I noticed a small bug in the documentation.", pronunciation: "/ˈnoʊtɪs/" },
    ],
    scenario: "You have fixed a bug in an open-source library. Write a clear description for your Pull Request to explain the problem and your solution.",
    speaking: "Role-play: You found a typo in a project's documentation. Write a short, polite 'issue' on GitHub to report it and offer to fix it yourself.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "look into", explanation: "(Recycled) To investigate a problem.", example: "Thanks for reporting this. I'll look into it." },
        { item: "clean up", explanation: "To improve the quality or organization of code or documentation.", example: "I can also clean up the formatting in this file." }
    ],
    compoundWords: [
        { item: "code of conduct", explanation: "A set of rules for participants in an open-source community.", example: "Make sure you read the code of conduct before contributing." },
        { item: "contributing guidelines", explanation: "A document that explains how to contribute to the project.", example: "The contributing guidelines explain how to set up the project locally." }
    ],
    didYouKnow: "Many projects have a 'good first issue' label. These are issues specifically chosen by maintainers as being good entry points for new contributors. It's a great way to start your open-source journey!",
    functionalChunks: {
        title: "Functional Chunks: Polite OSS Communication",
        chunks: [
          { chunk: "I was wondering if...", usage: "A very polite way to introduce a question or request." },
          { chunk: "I'd be happy to create a quick PR for this.", usage: "A polite way to offer your help to fix a problem you've found." },
          { chunk: "First of all, thanks for this amazing project.", usage: "A common and friendly way to start a conversation in an OSS issue or discussion." }
        ]
    },
    readingActivity: {
      title: "Reading: A GitHub Issue",
      text: "**Title**: Typo in README.md\n\n**Comment**:\nHi there! First of all, thanks for this amazing project.\n\nI noticed a small typo in the installation section of the `README.md` file. The word 'dependency' is misspelled.\n\nI'd be happy to create a quick pull request to fix it if you'd like. It's a small change, but it could help new users.\n\nThanks again!",
      comprehensionQuestions: [
        { question: "What is the problem the user is reporting?", answer: "A typo in the README.md file." },
        { question: "What does the user offer to do?", answer: "He offers to create a pull request to fix it." }
      ]
    },
    listeningActivity: {
        title: "Listening: A Maintainer's Video Message",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m08_l03_listening.mp3",
        transcript: "Hey everyone, thanks for all your contributions this month. We've merged 52 pull requests! For new contributors, please remember to read the contributing guidelines. And if you're looking for a place to start, check out the issues with the 'good first issue' label. We'd love your help.",
        comprehensionQuestions: [
            { question: "What should new contributors do first?", answer: "Read the contributing guidelines." },
            { question: "What label should new contributors look for?", answer: "The 'good first issue' label." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "Sarah, OSS Maintainer from California",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m08_l03_accent_us.mp3",
        transcript: "Hey, thanks for the PR! I was wondering if you could add a quick test for this? Also, I added the 'bug' label to the original issue."
      },
      {
        accent: "British English (UK)",
        speakerBio: "David, OSS Contributor from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m08_l03_accent_uk.mp3",
        transcript: "Hello, I'd like to contribute. I've forked the repository. Could you perhaps point me to a good first issue to look into?"
      },
      {
        accent: "German English (DE)",
        speakerBio: "Lukas, OSS Maintainer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m08_l03_accent_de.mp3",
        transcript: "This is a good pull request. Maybe we could also clean up the documentation in this file? What do you think about this suggestion?"
      }
    ]
};
