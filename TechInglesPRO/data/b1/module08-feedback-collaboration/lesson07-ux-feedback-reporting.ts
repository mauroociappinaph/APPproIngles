import { Lesson } from '../../../../types';

export const lesson07: Lesson = {
    title: "UX Feedback & Reporting",
    grammar: {
        title: "Reporting User Findings",
        explanation: "When reporting UX findings, use objective and data-focused language. Use phrases that summarize user behavior and survey results clearly.\n\n- **Reporting Behavior**: 'Users **found it** difficult to...'\n- **Reporting Data**: 'The survey **indicates that**...'\n- **User Quotes**: 'One user **commented that**...'",
        examples: [
            "Most users **struggled to find** the save button.",
            "The data **shows that** 80% of users **preferred** Design A.",
            "A common piece of feedback **was that** the page was too slow."
        ],
        commonMistakes: [
            {
                incorrect: "The users said that they struggled.",
                correct: "The user testing showed that many users struggled.",
                explanation: "When reporting formally, it's better to be objective. Refer to the data source ('user testing', 'the survey') rather than just saying 'the users said'."
            },
            {
                incorrect: "The data show that...",
                correct: "The data shows that...",
                explanation: "'Data' is often treated as an uncountable noun in modern English, so it takes a singular verb ('shows'). While 'data are' is technically correct in some academic contexts, 'data is/shows' is far more common."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The data ___ that 80% of users preferred Design A.",
            options: ["show", "shows", "are showing"],
            answer: "shows"
        }
    },
    vocabulary: [
        { item: "validation", explanation: "The process of checking if a product idea or feature meets user needs.", example: "We are in the product validation phase." },
        { item: "survey", explanation: "A list of questions to collect data from a group of users.", example: "Please fill out this user satisfaction survey." },
        { item: "user testing", explanation: "The process of observing users as they interact with a product to identify usability issues.", example: "We will conduct user testing sessions next week." },
        { item: "pain point", explanation: "A specific problem that users are experiencing.", example: "The main pain point is the confusing checkout process." },
        { item: "feedback", explanation: "(Recycled) Information from users about their experience.", example: "We gathered a lot of valuable feedback during the validation." },
        { item: "user persona", explanation: "A fictional character created to represent a key user type for a product. Personas are based on user research and help the team build empathy and make user-centered decisions.", example: "Our target user persona, 'Maria the Manager', helps us focus on features for busy professionals." },
        { item: "Key User Quote", explanation: "A powerful, representative quote from a user interview that is included in a report to build empathy and highlight a key finding.", example: "Our report included the Key User Quote: 'I just wanted to save, but I couldn't find the button.'" },
        { item: "findings", explanation: "The results or conclusions of an investigation or survey.", example: "The key findings of our research are in this report." },
        { item: "summarize", explanation: "To give a brief statement of the main points of something.", example: "Could you summarize the survey results for me?" },
        { item: "struggle", explanation: "(Verb) To experience difficulty and make a great effort to do something.", example: "Users often struggle with the new navigation menu." },
        { item: "gather", explanation: "To collect several things, often from different sources.", example: "We need to gather more user feedback before making a decision." },
        { item: "prominent", explanation: "Important and easy to see.", example: "The 'call to action' button should be more prominent." },
        { item: "data-focused", explanation: "Based on data and analysis rather than opinion.", example: "We need to make a data-focused decision." },
    ],
    scenario: "You have just finished a user survey for a new feature. Write a brief report for your Product Manager summarizing the key findings and user feedback.",
    speaking: "Role-play a user validation interview. Ask a user open-ended questions about a prototype. For example: 'Could you show me how you would complete this task? What are your thoughts on this screen?'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "run into", explanation: "(Recycled) To encounter a problem.", example: "In the user testing report, we noted that users often run into problems on the settings page." },
        { item: "point out", explanation: "(Recycled) To highlight or draw attention to something.", example: "It's important to point out in the summary that several users found the icon unintuitive." }
    ],
    compoundWords: [
        { item: "user journey map", explanation: "A visualization of the process that a person goes through in order to accomplish a goal, showing their steps, feelings, and pain points.", example: "The user journey map showed that the biggest frustration was during the checkout process." },
        { item: "feedback form", explanation: "A form for collecting user feedback.", example: "Please include a link to the feedback form in the email." }
    ],
    didYouKnow: "Basic UX skills are highly valuable for developers. They enable you to build a better professional profile for international teams, showing that you think not just about code, but also about the end-user's experience.",
    readingActivity: {
      title: "Reading: A UX Mini-Report Template",
      text: "**UX Feedback Summary**\n\n**Feature**: [Name of the Feature]\n**Method**: User Survey (25 Participants)\n\n**Key Findings**:\n1. **Positive Feedback**: 80% of users found the new design 'clean and modern'.\n2. **Main Pain Point**: 60% of users struggled to find the 'Export Data' button.\n3. **Key User Quote**: 'I like the new look, but I couldn't figure out how to get my data out.'\n\n**Recommendation**: Make the 'Export Data' button more prominent.",
      comprehensionQuestions: [
        { question: "What was the main problem users had?", answer: "They struggled to find the 'Export Data' button." },
        { question: "What was the recommendation?", answer: "To make the 'Export Data' button more prominent." }
      ]
    },
    listeningActivity: {
        title: "Listening: A User Survey Call",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m08_l07_listening.mp3",
        transcript: "Interviewer: 'Thanks for testing the prototype. Overall, what are your thoughts?'\nUser: 'Um, it looks nice, but I found it a bit confusing. I was looking for the search bar, but I couldn't find it. That was my main pain point.'",
        comprehensionQuestions: [
            { question: "What was the user's main pain point?", answer: "He couldn't find the search bar." },
            { question: "What was his overall impression?", answer: "He thought it looked nice but was a bit confusing." }
        ]
    },
};