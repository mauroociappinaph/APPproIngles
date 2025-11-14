import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Data Storytelling & Visual Analytics",
    grammar: {
        title: "Data-Driven Narration & Persuasive Analysis",
        explanation: "Data storytelling combines data with a narrative. Use narrative tenses to describe the 'story' of the data and persuasive language to highlight insights and recommend action.",
        examples: [
            "As you can see from this chart, our user engagement **started** strong, but then it **began to decline** in Q3. This **was caused by**...",
            "This **outlier** in the data **tells a fascinating story** about a specific user segment.",
            "The **clear trend** in the data **suggests that we must** invest in mobile optimization."
        ],
        commonMistakes: [
            {
                incorrect: "Ineffective: 'The chart shows a 20% drop.'",
                correct: "More Effective: 'This chart tells a story. While our sign-ups were high, we saw a 20% drop in engagement, which suggests our onboarding is failing to show users the product's value.'",
                explanation: "Data storytelling isn't just presenting data; it's about connecting data points to a narrative. Don't just show the 'what' (the data), explain the 'so what' (the story and the insight)."
            },
            {
                incorrect: "The trend suggests we should to invest in mobile.",
                correct: "The trend suggests that we should invest in mobile.",
                explanation: "After a reporting verb like 'suggests', it is more formal and grammatically correct to use a 'that' clause."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To make a data-driven argument, you should say: 'The data ___ that we must invest.'",
            options: ["thinks", "suggests", "feels"],
            answer: "suggests"
        }
    },
    vocabulary: [
        { item: "dashboard", explanation: "A visual interface that provides at-a-glance views of key metrics.", example: "The marketing dashboard shows our key performance indicators in real-time." },
        { item: "insight", explanation: "A deep understanding of a person or thing.", example: "The goal of data analysis is to find actionable insights." },
        { item: "trend", explanation: "A general direction in which something is developing or changing.", example: "We've identified a downward trend in user retention." },
        { item: "chart", explanation: "A graphical representation of data.", example: "This chart visualizes the sales data over the last year." },
        { item: "outlier", explanation: "A data point that differs significantly from other observations.", example: "We should investigate this outlier; it could be an error or a unique opportunity." },
        { item: "pattern", explanation: "A repeated or regular way in which something happens or is done.", example: "The algorithm detected a purchasing pattern among a specific group of users." },
        { item: "prediction", explanation: "A forecast of what will happen in the future.", example: "Our model's prediction is that sales will increase by 15% next quarter." }
    ],
    scenario: "You are a data analyst. You have discovered a critical insight in the user data. Create a 'data story' to present your findings to non-technical stakeholders, using a visual dashboard (like Tableau or Looker) to support your narrative.",
    speaking: "Prepare a one-minute presentation of an insight you found in a dataset. Start with the context, present the key data point, explain what it means (the insight), and recommend an action. 'This chart shows our user activity. The key insight is that while user numbers are high, engagement is low. This pattern tells us that users are not finding value after they sign up. My recommendation is to improve our onboarding process.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "drill down", explanation: "(Recycled) To examine something in more detail.", example: "Let's drill down into the data for the last quarter to understand this trend." }
    ],
    compoundWords: [
        { item: "data visualization", explanation: "The graphical representation of information and data.", example: "Effective data visualization is key to good data storytelling." },
        { item: "actionable insight", explanation: "An insight that can be used to make a concrete business decision.", example: "Our goal is not just data, but actionable insights." }
    ],
    didYouKnow: "A powerful technique in data storytelling is to start with the 'So what?'. Before you show any charts or numbers, answer the question your audience is thinking: 'Why should I care about this data?'. This frames your findings in terms of impact and makes the audience more receptive to your message.",
    readingActivity: {
        title: "Reading: The Story of a Chart",
        text: "**Data Points**:\n- User sign-ups increased by 50% in Q2.\n- Average time spent in the app decreased by 30% in Q2.\n- 75% of new users did not return after the first day.\n\n**The Story**:\n'Good morning. This chart tells a fascinating and worrying story. As you can see, our marketing campaign was a huge success; we **increased** sign-ups by 50% last quarter. However, this is only half the story. If we drill down, the data **reveals** a problem. Average time in the app **dropped** by 30%, and a staggering 75% of our new users never came back. This **pattern suggests that** while we are great at attracting users, our onboarding process is failing to show them the product's value. The clear insight is that we have a retention problem, not an acquisition problem. Therefore, my recommendation is that we **must shift** our focus from marketing to improving the first-time user experience.'",
        comprehensionQuestions: [
            { question: "What was the 'worrying' part of the story the data told?", answer: "That average time in the app decreased and a high percentage of new users did not return." },
            { question: "What is the final, actionable recommendation?", answer: "To shift focus from marketing to improving the first-time user experience." }
        ]
    }
};