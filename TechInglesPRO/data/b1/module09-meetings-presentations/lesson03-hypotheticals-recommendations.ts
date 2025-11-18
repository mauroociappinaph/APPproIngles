import { Lesson } from "../../../types"

export const lesson03: Lesson = {
  title: "Hypotheticals & Recommendations",
  grammar: {
    title: "Conditional Type 2 & Advanced Modals",
    explanation:
      "Use Conditional Type 2 for hypothetical or unreal situations. Use advanced modals to give strong advice or state obligations.\n\n- **Conditional Type 2**: 'If + Past Simple, ... would + verb'.\n- **Modals of Possibility**: 'might', 'could'.\n- **Modals of Obligation**: 'must', 'have to'.",
    examples: [
      "If we **had** more time, we **would improve** the documentation.",
      "This change **might** cause a problem in the future.",
      "You **must** add a test for this function.",
      "We **have to** fix this security issue before the release.",
    ],
    commonMistakes: [
      {
        incorrect:
          "If we would have more time, we would improve the documentation.",
        correct: "If we had more time, we would improve the documentation.",
        explanation:
          "In the 'if' clause of a second conditional, use the Past Simple ('had'), not 'would have'."
},
      {
        incorrect: "You must to add a test for this function.",
        correct: "You must add a test for this function.",
        explanation:
          "After modal verbs like 'must', 'might', 'could', etc., always use the base form of the verb without 'to'."
},
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "This change ___ cause a problem in the future.",
      options: ["must", "might", "have to"],
      answer: "might"
}
},
  vocabulary: [
    {
      item: "hypothetical",
      explanation: "Based on a possible situation rather than a real one.",
      example: "Let's consider a hypothetical scenario."
},
    {
      item: "recommendation",
      explanation:
        "A suggestion that something is good or suitable for a particular purpose.",
      example: "My recommendation is to use the new library."
},
    {
      item: "obligation",
      explanation: "Something that you must do.",
      example: "We have a legal obligation to protect user data."
},
    {
      item: "possibility",
      explanation: "A chance that something may happen or be true.",
      example: "There's a possibility that the server might go down."
},
    {
      item: "talk about",
      explanation: "To discuss or mention a particular subject.",
      example: "In the meeting, we need to talk about the project timeline.",
      pronunciation: "/tɔːk əˈbaʊt/"
},
  ],
  scenario:
    "In a sprint planning meeting, discuss a hypothetical situation: 'What would we do if our main cloud provider had a major outage?' Then, give strong recommendations on what the team must prioritize for the next sprint.",
  speaking:
    "If I had more time, I would refactor the entire legacy module. But for now, we must focus on the critical bugs. I think you should take on the login issue, as it's the highest priority.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [],
  compoundWords: [
    {
      item: "contingency plan",
      explanation:
        "A plan designed to take account of a possible future event or circumstance.",
      example: "We need a contingency plan for a database failure."
},
  ],
    didYouKnow: "In English, we often use 'were' instead of 'was' in the 'if' clause of Conditional Type 2, especially in formal writing, even for singular subjects. For example, 'If I were the project manager, I would change the deadline.' This is called the subjunctive mood."
};
