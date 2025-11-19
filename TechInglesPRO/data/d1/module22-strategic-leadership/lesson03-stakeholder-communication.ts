import { Lesson } from "@/types"

export const lesson03: Lesson = {
  title: "Stakeholder Communication & Reporting",
  grammar: {
    title: "Status Updates & Persuasive Language",
    explanation:
      "When communicating with stakeholders, language must be clear, concise, and focused on business impact. Use simple tenses for reporting, and persuasive language to manage expectations and negotiate priorities.\n\n- **Reporting Progress**: 'We **have completed** the first milestone.' / 'We **are currently on track**.'\n- **Persuasive Language**: 'By prioritizing [X], we can **deliver more value** sooner.'",
    examples: [
      "The project is currently **on schedule** and **within budget**.",
      "We have identified a **potential risk** that could impact the timeline.",
      "**I recommend** that we re-evaluate the priority of this deliverable.",
    ],
    commonMistakes: [
      {
        incorrect: "I recommend to re-evaluate the priority.",
        correct:
          "I recommend that we re-evaluate the priority. / I recommend re-evaluating the priority.",
        explanation:
          "The verb 'recommend' can be followed by a 'that' clause (often with the subjunctive 're-evaluate' instead of 're-evaluates') or a gerund ('re-evaluating'). It is not followed by a 'to' infinitive.",
      },
      {
        incorrect: "The project is on schedule and in budget.",
        correct: "The project is on schedule and within budget.",
        explanation:
          "The correct preposition to use with 'budget' in this context is 'within'.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "I recommend that we ___ the priority of this deliverable.",
      options: ["to re-evaluate", "re-evaluating", "re-evaluate"],
      answer: "re-evaluate",
    },
  },
  vocabulary: [
    {
      item: "deliverable",
      explanation:
        "(Recycled) A tangible product or result that must be delivered.",
      example:
        "The main deliverable for this quarter is the new analytics dashboard.",
    },
    {
      item: "budget",
      explanation: "The amount of money allocated for a project.",
      example: "We need to complete the project within the allocated budget.",
    },
    {
      item: "progress",
      explanation:
        "(Recycled) The forward movement towards a destination or goal.",
      example: "I will present the progress report in the meeting.",
    },
    {
      item: "risk",
      explanation:
        "A situation involving exposure to danger or a potential problem.",
      example:
        "There is a high risk of a delay if we don't get the resources we need.",
    },
    {
      item: "priority",
      explanation: "A thing that is regarded as more important than another.",
      example:
        "We need to agree on the priority of these new feature requests.",
    },
    {
      item: "stakeholder",
      explanation:
        "(Recycled) A person with an interest in a business, like an investor or executive.",
      example:
        "We have our weekly status meeting with the stakeholders on Friday.",
    },
    {
      item: "stakeholder analysis",
      explanation:
        "The process of identifying project stakeholders and assessing their interests and influence.",
      example:
        "A stakeholder analysis helps us tailor our communication strategy.",
    },
  ],
  scenario:
    "You are a Project Lead. In a status meeting with international stakeholders, you must present your team's progress, report a new risk that could impact the budget, and negotiate the priority of a new deliverable.",
  speaking:
    "Role-play: You are in a status meeting. 'Good morning. We are on track with our main deliverables. However, we have identified a new risk related to our third-party data provider that could impact our budget. I recommend we prioritize a solution for this risk over the new feature request.'",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "run over",
      explanation: "To take more time than planned.",
      example: "I will try not to let the meeting run over.",
    },
    {
      item: "push back",
      explanation: "(Recycled) To request a delay or resist a proposal.",
      example:
        "We may need to push back the deadline for the final deliverable.",
    },
  ],
  compoundWords: [
    {
      item: "status report",
      explanation:
        "(Recycled) A document that details the progress of a project.",
      example: "Please find the latest status report attached.",
    },
    {
      item: "roadmap",
      explanation:
        "(Recycled) A visual plan that outlines the vision and direction of a product.",
      example: "The new request is not on the current product roadmap.",
    },
  ],
  didYouKnow:
    "Effective stakeholder communication involves tailoring your message. For executive stakeholders, focus on the 'why' and 'what' (business impact, ROI, risks). For technical stakeholders (like other engineering teams), you can go deeper into the 'how' (the implementation details, the architecture).",
  functionalChunks: {
    title: "Managing Stakeholder Meetings",
    chunks: [
      {
        chunk: "To bring you up to speed...",
        usage: "To update stakeholders on the current situation.",
      },
      {
        chunk: "The project is currently on track / slightly behind schedule.",
        usage: "To give a high-level status of the timeline.",
      },
      {
        chunk: "We've encountered an unexpected issue...",
        usage: "To introduce a new problem or risk.",
      },
      {
        chunk: "Our proposed solution is to...",
        usage: "To present your plan to solve a problem.",
      },
      {
        chunk: "Given the current priorities, I recommend we...",
        usage: "To make a formal recommendation based on existing goals.",
      },
    ],
  },
  readingActivity: {
    title: "Reading: Stakeholder Status Report",
    text: "Subject: Project Phoenix - Weekly Status Update\n\nHi Stakeholders,\n\nTo bring you up to speed, the project is currently on track and within budget. We have completed the first milestone, and the team is now working on the main deliverable for Q3.\n\nHowever, we have identified a potential risk. Our key third-party API provider has announced a change that could impact our timeline. We are currently assessing the impact.\n\nGiven this new development, I recommend that we pause the development of the 'nice-to-have' features and prioritize building a mitigation for this risk. This will ensure we still meet our core objectives for the quarter.\n\nBest regards,\nProject Lead",
        comprehensionQuestions: [
      {
        question: "What is the current status of the project?",
        answer: "It is on track and within budget.",
      },
      {
        question:
          "What is the project lead's recommendation to handle the new risk?",
        answer:
          "To pause development on 'nice-to-have' features and prioritize a solution for the risk.",
      },
  ],
},
}
