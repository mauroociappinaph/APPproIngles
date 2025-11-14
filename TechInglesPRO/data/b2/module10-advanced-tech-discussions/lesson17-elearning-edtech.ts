import { Lesson } from '../../../../types';

export const lesson17: Lesson = {
    title: "E-learning & EdTech",
    grammar: {
        title: "Instructional Writing & Outcome Statements",
        explanation: "Creating educational content requires clear, instructional language and well-defined learning outcomes.\n\n- **Instructions**: Use clear imperatives. 'First, open the file. Then, run the command.'\n- **Outcome Statements**: Use action verbs to describe what the learner will be able to do. 'By the end of this module, you will be able to...'",
        examples: [
            "**By the end of this course, you will be able to** build a full-stack web application.",
            "The **learning outcome** for this module is to understand the principles of asynchronous JavaScript.",
            "**First, watch** the introductory video. **Next, complete** the coding exercise."
        ],
        commonMistakes: [
            {
                incorrect: "You will can build a web application.",
                correct: "You will be able to build a web application.",
                explanation: "'Can' is a modal verb and cannot be used after another modal verb like 'will'. The correct structure is 'will be able to'."
            },
            {
                incorrect: "The learning outcome is you understand the principles.",
                correct: "The learning outcome is to understand the principles.",
                explanation: "When defining an outcome or goal, it's common to use the infinitive with 'to' ('to understand', 'to build', 'to create')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "First, ___ the introductory video. Next, complete the coding exercise.",
            options: ["you watch", "watching", "watch"],
            answer: "watch"
        }
    },
    vocabulary: [
        { item: "course", explanation: "A series of lessons or lectures on a particular subject.", example: "I enrolled in an online course on machine learning." },
        { item: "module", explanation: "(Recycled) A self-contained unit of a course.", example: "This course is divided into ten modules." },
        { item: "skill", explanation: "The ability to do something well; expertise.", example: "The goal of this course is to teach practical skills." },
        { item: "badge", explanation: "A digital credential that recognizes a skill or achievement.", example: "You will receive a digital badge upon completion of the course." },
        { item: "LMS (Learning Management System)", explanation: "A software application for the administration, documentation, tracking, and delivery of educational courses.", example: "Our company uses a custom LMS for internal training." },
        { item: "syllabus", explanation: "An outline of the subjects in a course of study or teaching.", example: "The course syllabus lists all the modules and their learning outcomes." },
    ],
    scenario: "You are an expert in your field and have decided to create an online course. Plan the first module of your course, define its learning outcomes, and write the script for the introductory video.",
    speaking: "Simulate the first minute of an online class. Welcome your students and present the learning outcomes for the first module. 'Welcome everyone! In this first module, you are going to learn the fundamentals of... By the end of this section, you will be able to...'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "sign up for", explanation: "To register for a course or service.", example: "Have you signed up for the advanced Python course yet?" },
        { item: "go through", explanation: "To carefully examine or review a set of material.", example: "Please go through the orientation module before you begin." }
    ],
    compoundWords: [
        { item: "learning platform", explanation: "An online environment for e-learning.", example: "We are launching our new course on a global learning platform." },
        { item: "course outline", explanation: "A summary of the main points of a course; a syllabus.", example: "The course outline is available on the website." }
    ],
    didYouKnow: "In EdTech, 'gamification' is the application of game-design elements (like points, badges, and leaderboards) to non-game contexts to increase user engagement. Many learning platforms use gamification to motivate students.",
    readingActivity: {
        title: "Reading: Course Syllabus",
        text: "**Course: Introduction to Python for Data Science**\n\n**Course Description**: This course provides a foundation in Python programming for data analysis.\n\n**Module 1: Python Basics**\n*   **Learning Outcome**: By the end of this module, you **will be able to** write simple Python scripts, understand variables, and use control structures.\n*   **Activities**: First, **watch** the video lectures. Then, **complete** the five coding exercises. Finally, **take** the module quiz.\n\nUpon successful completion of the entire course, you will receive a digital **badge**.",
        comprehensionQuestions: [
            { question: "What is the learning outcome for Module 1?", answer: "The learner will be able to write simple Python scripts, understand variables, and use control structures." },
            { question: "What is the first activity in Module 1?", answer: "To watch the video lectures." }
        ]
    }
};