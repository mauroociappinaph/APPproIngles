import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "Resource Planning & Estimates",
    grammar: {
        title: "Quantifiers & Countable/Uncountable Nouns",
        explanation: "To talk about amounts, we use different words for countable and uncountable nouns.\n\n" +
            "- **Countable nouns** are things you can count (e.g., one task, two tasks). Use **'How many...?'**, **'many'**, **'a few'**.\n" +
            "- **Uncountable nouns** are things you can't count (e.g., time, work, information, effort). Use **'How much...?'**, **'much'**, **'a little'**.\n\n" +
            "You can use **'some'**, **'a lot of'**, and **'any'** for both.",
        examples: [
            "**How many** tasks are in the sprint?",
            "**How much** time do we have?",
            "We have **a lot of** work to do.",
            "I don't have **many** tickets assigned to me.",
            "We have **a little** time left.",
            "Do we have **any** information about the requirements?",
            "We have **some** new bugs to triage."
        ],
        commonMistakes: [
            {
                incorrect: "How much tasks are in the sprint?",
                correct: "How many tasks are in the sprint?",
                explanation: "'Tasks' is a countable noun (one task, two tasks), so you must use 'how many'."
            },
            {
                incorrect: "I don't have much tickets assigned to me.",
                correct: "I don't have many tickets assigned to me.",
                explanation: "Use 'many' with countable nouns like 'tickets' in negative sentences and questions."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "We have ___ time left.",
            options: ["a few", "many", "a little"],
            answer: "a little"
        }
    },
    vocabulary: [
        { item: "estimate", explanation: "An approximate calculation of the size or amount of something.", example: "What's your estimate for this task?", pronunciation: "/ˈɛstɪmət/" },
        { item: "story points", explanation: "An abstract number that represents the relative effort of a task in agile development. It is not directly connected to hours.", example: "This task is 5 story points." },
        { item: "resources", explanation: "The people, money, or equipment available to complete a project.", example: "We don't have enough resources to finish on time.", pronunciation: "/rɪˈsɔːrsɪz/" },
        { item: "budget", explanation: "The amount of money available for a project.", example: "How much budget is left for this quarter?", pronunciation: "/ˈbʌdʒɪt/" },
        { item: "time", explanation: "The uncountable resource measured in hours, days, etc.", example: "We need more time for testing." },
        { item: "effort", explanation: "The physical or mental work needed to do something.", example: "How much effort will this task require?", pronunciation: "/ˈɛfərt/" },
        { item: "workload", explanation: "The amount of work to be done by a person or team.", example: "My workload is very high this week.", pronunciation: "/ˈwɜːrkloʊd/" },
        { item: "bandwidth", explanation: "(Metaphor) A person's capacity to take on more work.", example: "I don't have the bandwidth to take on another project right now.", pronunciation: "/ˈbændwɪdθ/" },
        { item: "vary", explanation: "(Verb) To be different in different situations.", example: "The time to complete a task can vary between developers.", pronunciation: "/ˈveəri/" },
        { item: "roughly", explanation: "(Adverb) Approximately; not exactly.", example: "A 2-point story should be roughly twice the effort of a 1-point story.", pronunciation: "/ˈrʌfli/" },
    ],
    scenario: "You are in a sprint planning meeting. Ask questions about the size of the tasks and the resources available.",
    speaking: "How many story points is this task? And how much time do we have for testing? It seems like we have a lot of work, but not many developers available for this sprint.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "figure out", explanation: "(Recycled) To calculate or determine something.", example: "We need to figure out how many developers we need." },
    ],
    compoundWords: [
        { item: "time-consuming", explanation: "Taking a lot of time to do.", example: "The data migration will be a time-consuming task." }
    ],
    didYouKnow: "'Story points' are intentionally abstract. Instead of estimating in hours (e.g., 'This will take 8 hours'), teams estimate in points (e.g., 'This is a 3-point story'). This separates the estimate of effort from the time it takes, which can vary between developers. A 2-point story should be roughly twice the effort of a 1-point story.",
    readingActivity: {
      title: "Reading: A Planning Discussion",
      text: "Manager: Okay team, let's plan the sprint. **How many** tasks can we do?\n\nDeveloper A: We have **a lot of** work in the backlog. I don't think we have **much** time for new features. We only have **a few** developers available.\n\nManager: I see. **How much** effort is the main task?\n\nDeveloper B: It's a big task. It needs **a lot of** concentration. I estimate 8 story points. I have very **little** bandwidth for anything else.",
      comprehensionQuestions: [
        { question: "Does the team have much time for new features?", answer: "No, they don't have much time." },
        { question: "How many developers are available?", answer: "Only a few." }
      ]
    },
};