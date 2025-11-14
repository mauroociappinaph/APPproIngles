import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Teamwork and Collaboration",
    grammar: {
        title: "Imperatives & Collaborative Expressions",
        explanation: "Use imperatives to give clear instructions or assign tasks. Combine them with polite expressions for effective teamwork.\n\n- **Imperatives**: 'Assign this to me.', 'Review my code.'\n- **Collaborative Phrases**: 'Let's work together on this.', 'Can you help me with...?'",
        examples: [
            "**Please review** my latest pull request.",
            "**Assign** this ticket to the design team.",
            "**Let's collaborate** on the solution for this bug.",
            "**Could you give me some feedback** on this mockup?"
        ],
        commonMistakes: [
            {
                incorrect: "Let's to collaborate on this.",
                correct: "Let's collaborate on this.",
                explanation: "'Let's' is a contraction of 'let us'. After 'let's', always use the base form of the verb without 'to'."
            },
            {
                incorrect: "Could you to give me some feedback?",
                correct: "Could you give me some feedback?",
                explanation: "After modal verbs like 'could', always use the base form of the verb without 'to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ you give me some feedback on this mockup?",
            options: ["Let's", "Could", "Assign"],
            answer: "Could"
        }
    },
    vocabulary: [
        { item: "assign", explanation: "To give someone a particular job or task to do.", example: "The team lead will assign the tasks for this sprint.", pronunciation: "/əˈsaɪn/" },
        { item: "collaborate", explanation: "To work together with someone in order to achieve something.", example: "We need to collaborate with the backend team on this feature.", pronunciation: "/kəˈlæbəreɪt/" },
        { item: "feedback", explanation: "(Recycled) Information about someone's performance, used to make improvements.", example: "Constructive feedback is very important for our team.", pronunciation: "/ˈfiːdbæk/" },
        { item: "ownership", explanation: "Taking responsibility for a task from start to finish.", example: "Taking ownership of a task is a valuable skill.", pronunciation: "/ˈoʊnərʃɪp/" },
        { item: "workstation", explanation: "A powerful computer, or the desk and area where a person works.", example: "We use a shared workstation for pair programming.", pronunciation: "/ˈwɜːrkˌsteɪʃən/" },
    ],
    scenario: "Participate in a sprint planning meeting to discuss, divide, and assign tasks among team members.",
    speaking: "Okay team, let's divide the tasks. I can take ownership of the API endpoint. Maria, could you please review my code when I'm done? Let's collaborate on the testing part.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "pair up", explanation: "To form a team of two people to work on a task together (common in pair programming).", example: "Let's pair up to solve this difficult bug." },
        { item: "take on", explanation: "To accept a particular job or responsibility.", example: "I can take on the documentation task for this sprint." }
    ],
    compoundWords: [
        { item: "team player", explanation: "Someone who works well as a member of a team.", example: "He's a great developer and a real team player." },
        { item: "task assignment", explanation: "The process of assigning tasks to team members.", example: "The project manager is responsible for task assignment." }
    ],
    didYouKnow: "A popular collaboration technique in software development is 'pair programming', where two developers work together at one workstation. One, the 'driver', writes code while the other, the 'navigator', reviews each line as it's typed. This helps catch errors early and improves knowledge sharing.",
    readingActivity: {
        title: "Reading: Planning Meeting Summary",
        text: "Summary of today's planning meeting:\n\nWe need to **collaborate** on the new feature. Here is the task assignment:\n\n*   Maria will **take on** the UI design. **Assign** ticket #456 to her.\n*   Leo will work on the backend. He will take **ownership** of the API.\n*   Leo and I will **pair up** to work on the database integration.\n\n**Let's** all give each other good **feedback** during the code reviews.",
        comprehensionQuestions: [
            { question: "Who will take on the UI design?", answer: "Maria." },
            { question: "Who will work on the database integration?", answer: "Leo and the author of the summary will pair up on it." }
        ]
    },
    functionalChunks: {
        title: "Functional Chunks: Office & IT Phrases",
        chunks: [
            { chunk: "I'm on it.", usage: "To confirm you have started or will start working on a task." },
            { chunk: "Let's catch up later.", usage: "To suggest a meeting to share updates." },
            { chunk: "Could you send it over?", usage: "A polite way to ask someone to send you a file or link." },
            { chunk: "What's next?", usage: "To ask about the next step or task in a process." },
            { chunk: "I'll get back to you on that.", usage: "To say you will provide an answer or update later." }
        ]
    }
};