import { Lesson } from '../../../types';

export const lesson04: Lesson = {
    title: "Explaining Code Changes & Solutions",
    grammar: {
        title: "Past Simple & Connectors",
        explanation: "Use the **Past Simple** to describe what you did. Use connectors to explain the reason, result, or contrast of your changes.\n\n- **because**: to give a reason.\n- **so**: to show a result.\n- **although / while**: to show a contrast.",
        examples: [
            "I **updated** the file **because** it was obsolete.", 
            "The tests **failed**, **so** I **fixed** them.", 
            "**Although** the code works, it is not very readable.",
            "I fixed the main bug, **while** Maria worked on the documentation."
        ],
        commonMistakes: [
            {
                incorrect: "The tests failed, because I fixed them.",
                correct: "The tests failed, so I fixed them.",
                explanation: "'Because' introduces a reason, while 'so' introduces a result. The tests failing was the reason you fixed them, making the fix the result."
            },
            {
                incorrect: "Because the old version was slow, so I updated the code.",
                correct: "Because the old version was slow, I updated the code. / The old version was slow, so I updated the code.",
                explanation: "Don't use two connectors like 'because' and 'so' together to link the same two clauses. One is sufficient."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "I updated the file ___ it was obsolete.",
            options: ["so", "because", "although"],
            answer: "because"
        }
    },
    vocabulary: [
        { item: "commit", explanation: "Guardar un conjunto de cambios en el repositorio.", example: "I made a commit with the bug fix.", pronunciation: "/kəˈmɪt/" },
        { item: "reason", explanation: "La causa o explicación de una acción.", example: "The reason for the change was to improve performance.", pronunciation: "/ˈriːzən/" },
        { item: "improve", explanation: "Hacer algo mejor.", example: "I wanted to improve the readability of the code.", pronunciation: "/ɪmˈpruːv/" },
        { item: "update", explanation: "Modernizar o añadir nueva información.", example: "I need to update the dependencies.", pronunciation: "/ʌpˈdeɪt/" },
        { item: "explain", explanation: "Hacer algo claro o fácil de entender.", example: "Can you explain the reason for this commit?", pronunciation: "/ɪkˈspleɪn/" },
        { item: "pull request", explanation: "(Recycled) A request to merge code changes.", example: "I explained my changes in the pull request description." },
        { item: "root cause", explanation: "(Recycled) The fundamental reason for a problem.", example: "I found the root cause, so I made a commit to fix it." },
        { item: "Could you repeat the reason?", explanation: "Pide que aclaren la justificación de un cambio.", example: "I didn't understand why you did that. Could you repeat the reason?" },
        { item: "Could you spell that?", explanation: "Pide que deletreen el nombre de un archivo o variable que fue cambiado.", example: "A: 'I updated the 'utl-helpers' file.' B: 'Could you spell that?'" },
        { item: "What does 'commit' mean?", explanation: "Pide el significado de un término en una explicación.", example: "You said you 'made a commit'. What does 'commit' mean?" }
    ],
    scenario: "Explicar los cambios que hiciste en un Pull Request o en un 'commit message'.",
    speaking: "I updated the code because the old version was slow. So, I made a commit to improve the performance. If you check my pull request, I explained the reason there.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "figure out", explanation: "Entender o resolver un problema.", example: "I needed to figure out the root cause." },
        { item: "sort out", explanation: "Resolver un problema o poner algo en orden.", example: "I sorted out the issue with a new commit." },
        { item: "roll back", explanation: "Revertir a una versión anterior.", example: "The changes didn't work, so we had to roll back the commit." },
    ],
    didYouKnow: "The software development lifecycle (SDLC) evolved from hardware manufacturing processes. NASA's Apollo program popularized structured development methodologies. The software development lifecycle (SDLC) evolved from hardware manufacturing processes. NASA's Apollo program popularized structured development methodologies. The software development lifecycle (SDLC) evolved from hardware manufacturing processes. NASA's Apollo program popularized structured development methodologies. version control",
        { item: "test case", explanation: "Un conjunto de condiciones bajo las cuales un tester determina si una aplicación funciona correctamente.", example: "I updated the test case because the requirements changed." }
    ],
    readingActivity: {
        title: "Reading: A Pull Request Description",
        text: "## PR: Update Login Logic\n\nThis pull request updates the login function. I improved the code because the old function was too slow. My commit adds a new validation method, so the login process is now faster and more secure. I explained all the changes in the commit messages. Please review.",
        comprehensionQuestions: [
            { question: "Why did the developer improve the code?", answer: "Because the old function was too slow." },
            { question: "What is the result of the new commit?", answer: "The login process is now faster and more secure." }
        ]
    },
    listeningActivity: {
        title: "Listening: Daily Stand-up Update",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m05_l02_listening.mp3",
        transcript: "Yesterday I figured out the problem with the API. The reason was an old dependency, so I updated it in a new commit. I will open a pull request today to merge the changes.",
        comprehensionQuestions: [
            { question: "What was the reason for the problem?", answer: "An old dependency." },
            { question: "What did the speaker do to fix it?", answer: "He updated the dependency in a new commit." }
        ]
    },
    pronunciationClinic: {
        title: "Pronunciation Clinic: Explaining Changes",
        explanation: "Pay attention to the stress in these key verbs.",
        examples: [
            { term: "im-PROVE", phonetic: "/ɪmˈpruːv/", tip: "Stress the second syllable." },
            { term: "up-DATE", phonetic: "/ʌpˈdeɪt/ (verb), /ˈʌpdeɪt/ (noun)", tip: "Stress the second syllable for the verb, but the first for the noun ('an UP-date')." },
            { term: "ex-PLAIN", phonetic: "/ɪkˈspleɪn/", tip: "Stress the second syllable." }
        ]
    },
    globalAccentLab: [
        {
            accent: "American English (Texas)",
            speakerBio: "David, Backend Engineer from Austin",
            audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m05_l02_accent_us.mp3",
            transcript: "Alright, so I made a commit to update the config file. The reason is that the old settings were causing errors. I explained it all in the PR."
        },
        {
            accent: "British English (Manchester)",
            speakerBio: "Sarah, DevOps Engineer from Manchester",
            audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m05_l02_accent_uk.mp3",
            transcript: "Right, so the build failed. I figured out it was because of a broken test, so I've sorted it out with a new commit. I'll merge it once it's approved."
        },
        {
            accent: "German English (Munich)",
            speakerBio: "Franz, Engineer from Munich",
            audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a2_m05_l02_accent_de.mp3",
            transcript: "I made a commit. The reason was to improve the performance. So now, the query is much faster."
        }
    ]
};