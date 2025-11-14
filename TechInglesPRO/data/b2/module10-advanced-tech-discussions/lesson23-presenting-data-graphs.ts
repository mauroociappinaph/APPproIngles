import { Lesson } from '../../../../types';

export const lesson23: Lesson = {
    title: "Presenting Data: Describing Graphs & Charts",
    difficulty: 'Intermediate',
    grammar: {
        title: "Language of Trends: Verbs, Adjectives & Adverbs",
        explanation: "To describe trends in a graph, you need to combine verbs, adjectives, and adverbs correctly.\n\n- **Verb**: Describes the action. (e.g., 'to increase')\n- **Adjective**: Describes a noun. (e.g., 'a **sharp** increase')\n- **Adverb**: Describes a verb. (e.g., 'It increased **sharply**.')",
        examples: [
            "User engagement **increased sharply** in Q3.",
            "There was a **slight decrease** in server response time.",
            "The numbers **remained stable** throughout the month.",
            "Sales **fluctuated dramatically** in the last week."
        ],
        commonMistakes: [
            {
                incorrect: "The numbers increased sharp.",
                correct: "The numbers increased sharply.",
                explanation: "To describe *how* an action happened (the verb 'increased'), you must use an adverb ('sharply'), not an adjective ('sharp')."
            },
            {
                incorrect: "We saw a decrease slightly.",
                correct: "We saw a slight decrease.",
                explanation: "When describing a noun ('decrease'), you must use an adjective ('slight'), not an adverb ('slightly')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "User engagement increased ___ in Q3.",
            options: ["sharp", "sharply", "sharpen"],
            answer: "sharply"
        }
    },
    vocabulary: [
        { item: "chart / graph", explanation: "A visual representation of data.", example: "This bar chart shows our quarterly sales." },
        { item: "bar chart", explanation: "A graph that uses rectangular bars to represent data.", example: "A bar chart is good for comparing different categories." },
        { item: "line graph", explanation: "A graph that uses points connected by lines to show how something changes over time.", example: "This line graph shows user growth over the last year." },
        { item: "pie chart", explanation: "A circular chart divided into slices to show proportion.", example: "The pie chart shows the distribution of our user base by country." },
        { item: "axis (plural: axes)", explanation: "The horizontal (X-axis) and vertical (Y-axis) lines on a graph.", example: "The Y-axis represents the number of users." },
        { item: "legend", explanation: "The key that explains the symbols or colors used in a chart.", example: "The legend shows that the blue line is for new users." },
        { item: "increase / rise / grow", explanation: "(Verb) To go up.", example: "Our numbers are continuing to grow." },
        { item: "decrease / fall / drop", explanation: "(Verb) To go down.", example: "Performance dropped after the last deployment." },
        { item: "remain stable / level off", explanation: "(Verb) To stay the same.", example: "After a period of growth, the numbers leveled off." },
        { item: "fluctuate", explanation: "(Verb) To rise and fall irregularly.", example: "The server load tends to fluctuate during the day." },
        { item: "peak", explanation: "(Verb/Noun) To reach the highest point.", example: "Traffic peaked at 5 PM." },
    ],
    scenario: "You are a data analyst presenting a performance dashboard to the product team. Explain the trends in user engagement and server response times over the last quarter.",
    speaking: "Practice describing a graph. 'This line graph shows our monthly active users. As you can see, there was a sharp increase in January, followed by a period where the numbers remained stable. Then, we see a slight decrease in March.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "data visualization", explanation: "(Recycled) The graphical representation of data.", example: "Good data visualization makes complex data easier to understand." },
        { item: "time series", explanation: "A series of data points indexed in time order. A line graph is a common way to visualize a time series.", example: "This chart is a time series of our daily active users." }
    ],
    didYouKnow: "Anscombe's quartet comprises four datasets that have nearly identical simple statistical properties, yet appear very different when graphed. It's a famous example that demonstrates the importance of visualizing data before analyzing it and the effect of outliers on statistical properties.",
    functionalChunks: {
        title: "Functional Chunks: Presenting a Graph",
        chunks: [
            { chunk: "This chart illustrates...", usage: "To introduce a graph and its purpose." },
            { chunk: "As you can see from the graph...", usage: "To draw the audience's attention to the visual data." },
            { chunk: "The horizontal axis represents [time], and the vertical axis shows [quantity].", usage: "To explain the axes of your graph." },
            { chunk: "What's particularly interesting here is...", usage: "To highlight a key insight or data point." },
            { chunk: "The key takeaway from this chart is that...", usage: "To summarize the main conclusion from the data." }
        ]
    },
    readingActivity: {
        title: "Reading: Analyzing User Engagement",
        text: "This line graph illustrates our daily active users for the last month. The X-axis represents the days, and the Y-axis represents the number of users.\n\nAs you can see, there was a **sharp increase** in the first week after we launched the new feature. User numbers **grew rapidly** from 10,000 to 15,000. After that, the numbers **remained stable** for about two weeks. However, in the final week, there was a **slight drop**. We need to investigate the reason for this decrease.",
        comprehensionQuestions: [
            { question: "What happened in the first week?", answer: "There was a sharp increase in daily active users." },
            { question: "What was the trend in the final week?", answer: "There was a slight drop in users." }
        ]
    }
};