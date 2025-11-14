import { Lesson } from '../../../../types';

export const lesson04: Lesson = {
    title: "Presenting UX Research & Inclusive Design",
    grammar: {
        title: "Analyzing & Presenting Data",
        explanation: "When presenting UX research, use language that clearly communicates findings and their implications. Combine objective data reporting with persuasive recommendations.\n\n- **Reporting Findings**: 'Our research **indicates that** 70% of users...'\n- **Highlighting Insights**: 'A key **insight** from the user journey mapping was...'\n- **Making Recommendations**: 'Based on this data, **we recommend** that...'",
        examples: [
            "The data **suggests that** users are struggling with the current navigation.",
            "This **user journey map illustrates** the primary pain points in the onboarding process.",
            "Therefore, our analysis **supports the conclusion that** we should redesign the dashboard."
        ],
        commonMistakes: [
            {
                incorrect: "The data suggest that users are struggling.",
                correct: "The data suggests that users are struggling.",
                explanation: "In modern technical and business English, 'data' is most often treated as an uncountable noun, taking a singular verb ('suggests')."
            },
            {
                incorrect: "Based on this data, we recommend to redesign the dashboard.",
                correct: "Based on this data, we recommend that we redesign the dashboard. / we recommend redesigning the dashboard.",
                explanation: "The verb 'recommend' is followed by a 'that' clause or a gerund (-ing form), not a 'to' infinitive."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The data ___ that users are struggling with the current navigation.",
            options: ["suggest", "suggests", "are suggesting"],
            answer: "suggests"
        }
    },
    vocabulary: [
        { item: "research", explanation: "The systematic investigation into and study of materials and sources in order to establish facts and reach new conclusions.", example: "We are conducting user research for the new feature." },
        { item: "user journey", explanation: "The path a user takes to complete a task, often visualized in a map.", example: "The user journey map helped us identify key frustrations." },
        { item: "inclusion / inclusive design", explanation: "The practice of designing products to be usable by as many people as possible, regardless of age, ability, or background.", example: "Inclusive design is not just a feature, it's a core principle." },
        { item: "persona", explanation: "(Recycled) A fictional character created to represent a user type.", example: "We created three personas based on our user research." },
        { item: "feedback", explanation: "(Recycled) Information provided by users about their experience.", example: "The qualitative feedback from the interviews was very insightful." },
        { item: "quantitative data", explanation: "Data that can be measured with numbers, like survey results or click rates.", example: "The quantitative data shows a high drop-off rate on the payment page." },
        { item: "qualitative data", explanation: "Descriptive data, often from interviews or observations, that provides context and 'why'.", example: "The qualitative data from the user interviews helped us understand the emotional journey." },
    ],
    scenario: "You have just completed a two-week user research study for a new feature aimed at a global audience. Prepare a presentation of your findings for stakeholders, including a user journey map, key personas, and recommendations for a more inclusive design.",
    speaking: "Present the 'persona' you developed from your research to a global team. Explain their goals, frustrations, and how your proposed inclusive design will help them achieve their objectives.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "drill down into", explanation: "(Recycled) To examine something in more detail.", example: "Let's drill down into the feedback from this specific user segment." }
    ],
    compoundWords: [
        { item: "user journey map", explanation: "A visual representation of the user's experience with a product or service.", example: "The user journey map is a powerful tool for building empathy." },
        { item: "inclusive design", explanation: "The methodology of designing products to be accessible and usable by all people.", example: "Microsoft is a major advocate for inclusive design." }
    ],
    didYouKnow: "Presenting qualitative data (like a powerful user quote or a video clip from a user test) alongside quantitative data (like a chart showing drop-off rates) is a highly persuasive technique. The data shows 'what' is happening, and the story shows 'why' it matters.",
    readingActivity: {
        title: "Reading: UX Research Findings",
        text: "**Subject: Summary of UX Research for Project 'Connect'**\n\n**1. Quantitative Data**: Our survey of 200 users indicates that 65% find the new dashboard 'confusing'. The analytics data supports this, showing an average task completion time that is 40% higher than our benchmark.\n\n**2. Qualitative Data**: A key insight from our user interviews was the feeling of being overwhelmed. One user commented, 'There are too many options; I don't know where to click.'\n\n**3. Persona**: Based on this, we developed 'Maria the Multitasker', a persona representing our core user who is busy and needs to complete tasks quickly and efficiently.\n\n**4. Recommendation**: Our analysis supports the conclusion that we should simplify the main navigation. We recommend a card-based design that prioritizes the top three user tasks.",
        comprehensionQuestions: [
            { question: "What does the quantitative data indicate?", answer: "That 65% of users find the dashboard confusing and task completion time is 40% higher than the benchmark." },
            { question: "What is the final recommendation based on the research?", answer: "To simplify the main navigation with a card-based design." }
        ]
    }
};