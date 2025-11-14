import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Agile Methods: Scrum & Kanban",
    grammar: {
        title: "Language for Agile Planning",
        explanation: "Use different future forms to talk about plans and arrangements in Agile.\n\n- **Going to**: For plans and intentions. 'We **are going to** focus on the backlog this sprint.'\n- **Will**: For decisions made at the moment of speaking or for predictions. 'I **will take** this ticket.'\n- **Present Continuous**: For fixed arrangements, like meetings. '**I'm meeting** with the Product Owner tomorrow.'",
        examples: [
            "What **are we going to** prioritize in this sprint?",
            "**I'm having** a planning session with my team this afternoon.",
            "In the retrospective, we **will discuss** what went well."
        ],
        commonMistakes: [
            {
                incorrect: "I am going to working on this ticket.",
                correct: "I am going to work on this ticket.",
                explanation: "After 'be going to', always use the base form of the verb (work), not the -ing form."
            },
            {
                incorrect: "I will to take this ticket.",
                correct: "I will take this ticket.",
                explanation: "After modal verbs like 'will', use the base form of the verb without 'to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "In the retrospective, we ___ what went well.",
            options: ["are discussing", "will discuss", "going to discuss"],
            answer: "will discuss"
        }
    },
    vocabulary: [
        { item: "sprint", explanation: "A short, time-boxed period when a scrum team works to complete a set amount of work.", example: "This sprint will last for two weeks." },
        { item: "backlog", explanation: "An ordered list of everything that is known to be needed in the product.", example: "The product owner is responsible for managing the backlog." },
        { item: "ticket", explanation: "(Recycled) A task or issue registered in a tracking system.", example: "I will take the next ticket from the backlog." },
        { item: "retrospective", explanation: "A meeting held at the end of a sprint to reflect on what went well and what could be improved.", example: "We will discuss our workflow in the sprint retrospective." },
        { item: "Kanban board", explanation: "A visual tool used to manage work as it moves through a process.", example: "Move the ticket to the 'In Progress' column on the Kanban board." },
        { item: "WIP (Work In Progress)", explanation: "The number of tasks that are currently being worked on.", example: "We have a WIP limit of three tasks per person." },
    ],
    // FIX: Added missing properties to conform to the Lesson type.
    scenario: "Participate in a sprint planning meeting, deciding which tasks to take on and discussing team capacity.",
    speaking: "I'm meeting with the Product Owner this afternoon to clarify the requirements for this ticket. After that, I will take on the login task. We are going to prioritize the user stories from the backlog for the rest of the sprint.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "break down", explanation: "To divide a large task into smaller, more manageable parts.", example: "We need to break down this large feature into smaller user stories." },
        { item: "take on", explanation: "To accept a particular job or responsibility.", example: "I have the capacity to take on another small task this sprint." },
        { item: "map out", explanation: "To plan something in detail.", example: "Let's map out all the dependencies before we start the sprint." }
    ],
    compoundWords: [
        { item: "sprint goal", explanation: "A short, one- or two-sentence description of what the team plans to achieve during the sprint.", example: "The sprint goal is to deliver the MVP of the new payment feature." },
        { item: "product backlog", explanation: "The full, prioritized list of all desired features for the product.", example: "The product owner is responsible for grooming the product backlog." }
    ],
    readingActivity: {
        title: "Reading: Choosing a Methodology",
        text: "Team Lead: 'Okay team, we have a new project. We need to decide on our agile method. We can use Scrum, with fixed sprints, or Kanban, which is more of a continuous flow.'\n\nDeveloper A: 'I think Scrum is better for this project. We **are going to** have a lot of new features, so working in two-week sprints **will help** us focus.'\n\nDeveloper B: 'I'm not so sure. The requirements might change a lot. With Kanban, we **will be** more flexible. We can just pull tickets from the backlog as we have capacity.'\n\nTeam Lead: 'Both are good points. Let's try Scrum for the first month. In the first retrospective, we **will discuss** if it's working for us. If not, we **will consider** switching to Kanban.'",
        comprehensionQuestions: [
            { question: "What is Developer A's reason for choosing Scrum?", answer: "He thinks working in sprints will help the team focus on the new features." },
            { question: "What is the Team Lead's final decision?", answer: "To try Scrum for the first month and then discuss it in the retrospective." }
        ]
    }
};