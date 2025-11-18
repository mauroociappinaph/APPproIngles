import { Lesson } from "../../../types"

export const lesson01: Lesson = {
  title: "Agile Methods: Scrum & Kanban",
  grammar: {
    title: "Advanced Future Forms in Technical Project Management",
    explanation:
      "**Master all 4 future forms for professional technical communication.**\n\n" +
      "1. **Will + Base Form**: Spontaneous decisions, predictions, immediate offers, promises\n" +
      "2. **Going to + Base Form**: Pre-planned intentions, evident trends, scheduled work\n" +
      "3. **Present Continuous (Be + V-ing)**: Fixed calendar arrangements, confirmed meetings, time-bound events\n" +
      "4. **Present Simple**: Official schedules, calendars, timetables, immutable deadlines\n\n" +
      "**Advanced Perfect Futures**: 'Will have finished' (completion by specific time), 'Will have been working' (duration by specific time)\n\n" +
      "**Will vs Going to - Critical Distinctions:**\n" +
      "- **Will**: Spontaneous decisions, immediate promises, predictions based on current evidence\n" +
      "- **Going to**: Pre-planned intentions, clear intentions, evident trends\n\n" +
      "**Technical Applications:**\n" +
      "- Project deadlines: 'The sprint **ends** next Friday' (Present Simple - fixed calendar)\n" +
      "- Team commitments: 'I **will debug** this issue right now' (Will - immediate decision)\n" +
      "- Roadmaps: 'We **are going to implement** microservices next quarter' (Going to - planned)\n" +
      "- Meetings: 'The Product Owner **is presenting** at 3 PM' (Present Continuous - confirmed arrangement)",

    examples: [
      // Will + Base Form
      "**Project Decisions**: 'If the build fails, I **will rollback** to the previous version immediately.'",
      "**Predictions**: 'This refactoring **will reduce** technical debt by 40%.'",
      "**Promises/Offers**: 'I **will review** your pull request before EOD.'",

      // Going to + Base Form
      "**Planned Work**: 'We **are going to refactor** the authentication module next sprint.'",
      "**Evident Trends**: 'This architecture **is going to bottleneck** as user scale increases.'",
      "**Pre-commitments**: 'The team **is going to adopt** TypeScript in the next iteration.'",

      // Present Continuous
      "**Confirmed Schedules**: '**I'm demoing** the new feature to stakeholders tomorrow.'",
      "**Calendar Events**: 'The sprint review **is starting** at 2 PM this Friday.'",
      "**Ongoing Arrangements**: 'We **are deploying** to production every Tuesday at midnight.'",

      // Present Simple (Calendars)
      "**Fixed Timelines**: 'Sprint planning **begins** every Monday at 9 AM.'",
      "**Official Deadlines**: 'Code freeze **happens** the day before release.'",
      "**Standard Processes**: 'QA **starts** after development completion.'",

      // Perfect Futures
      "**Completion Deadlines**: 'By Friday, we **will have finished** the API documentation.'",
      "**Duration Tracking**: 'By next quarter, we **will have been working** on this project for one year.'",
    ],

    commonMistakes: [
      {
        incorrect: "I will to take this ticket.",
        correct: "I will take this ticket.",
        explanation: "After 'will', use base form without 'to'."
},
      {
        incorrect: "We going to implement CI/CD.",
        correct: "We are going to implement CI/CD.",
        explanation:
          "'Going to' always needs the verb 'to be' conjugated (am/is/are)."
},
      {
        incorrect: "I will not finish on time.",
        correct: "I won't finish on time.",
        explanation:
          "Native speakers use contractions (won't) in casual technical conversations."
},
      {
        incorrect: "The retrospective is happening next week.",
        correct: "The retrospective happens every Friday.",
        explanation:
          "Use Present Simple for recurring calendar events, not just future occurrences."
},
      {
        incorrect: "We will finished the testing by Friday.",
        correct: "We will have finished the testing by Friday.",
        explanation:
          "Perfect futures need 'have + past participle' after 'will'."
},
      {
        incorrect:
          "Lead: 'The API integration **is going to take** extra time.' Dev: 'I **will handle** the authentication part.'",
        correct:
          "Lead: 'The API integration **is going to take** extra time.' Dev: 'I **will handle** the authentication part today.'",
        explanation:
          "In Sprint Planning: 'Going to' for planned estimates, 'Will' for immediate commitments, 'Present Continuous' for confirmed meetings."
},
    ],

    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "By the end of Q3, we ___ (implement) the new dashboard. The kickoff meeting ___ (happen) next Monday.",
      options: ["will have implemented", "happens"],
      answer: "will have implemented"
}
},
  vocabulary: [
    {
      item: "sprint",
      explanation:
        "A short, time-boxed period when a scrum team works to complete a set amount of work.",
      example: "This sprint will last for two weeks."
},
    {
      item: "backlog",
      explanation:
        "An ordered list of everything that is known to be needed in the product.",
      example: "The product owner is responsible for managing the backlog."
},
    {
      item: "ticket",
      explanation:
        "(Recycled) A task or issue registered in a tracking system.",
      example: "I will take the next ticket from the backlog."
},
    {
      item: "retrospective",
      explanation:
        "A meeting held at the end of a sprint to reflect on what went well and what could be improved.",
      example: "We will discuss our workflow in the sprint retrospective."
},
    {
      item: "Kanban board",
      explanation:
        "A visual tool used to manage work as it moves through a process.",
      example:
        "Move the ticket to the 'In Progress' column on the Kanban board."
},
    {
      item: "WIP (Work In Progress)",
      explanation: "The number of tasks that are currently being worked on.",
      example: "We have a WIP limit of three tasks per person."
},
  ],
  // FIX: Added missing properties to conform to the Lesson type.
  scenario:
    "Participate in a sprint planning meeting, deciding which tasks to take on and discussing team capacity.",
  speaking:
    "I'm meeting with the Product Owner this afternoon to clarify the requirements for this ticket. After that, I will take on the login task. We are going to prioritize the user stories from the backlog for the rest of the sprint.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "break down",
      explanation:
        "To divide a large task into smaller, more manageable parts.",
      example:
        "We need to break down this large feature into smaller user stories."
},
    {
      item: "take on",
      explanation: "To accept a particular job or responsibility.",
      example: "I have the capacity to take on another small task this sprint."
},
    {
      item: "map out",
      explanation: "To plan something in detail.",
      example: "Let's map out all the dependencies before we start the sprint."
},
  ],
  compoundWords: [
    {
      item: "sprint goal",
      explanation:
        "A short, one- or two-sentence description of what the team plans to achieve during the sprint.",
      example:
        "The sprint goal is to deliver the MVP of the new payment feature."
},
    {
      item: "product backlog",
      explanation:
        "The full, prioritized list of all desired features for the product.",
      example:
        "The product owner is responsible for grooming the product backlog."
},
  ],
    didYouKnow: "Agile methodologies, like Scrum and Kanban, grew from the manufacturing industry. Toyota developed the Kanban system in the 1940s to optimize automobile production. Lean manufacturing principles, focusing on reducing waste and continuous improvement, inspired the creation of Scrum in the 1990s."
};
