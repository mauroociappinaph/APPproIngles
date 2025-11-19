import { Lesson } from "@/types"

export const lesson03: Lesson = {
  title: "Growing OSS Communities",
  grammar: {
    title: "Mentoring & Leadership Language",
    explanation:
      "When leading an open-source project, your communication is crucial. Use suggestive, non-demanding language for reviewing contributions and open-ended coaching questions for mentoring.\n\n- **Reviewing**: 'Have you considered...?', 'A potential improvement could be...'\n- **Mentoring**: 'What was your thought process here?', 'What are some alternative approaches you can think of?'",
    examples: [
      "**Perhaps we could** add a test case for this edge scenario.",
      "That's a great first contribution! **What do you think the next step should be?**",
      "I'm wondering if this change **might have an impact on** performance. Have you benchmarked it?",
    ],
    commonMistakes: [
      {
        incorrect: "Ineffective: 'You should have added a test.'",
        correct:
          "More Effective: 'This looks solid. What was your thought process for the testing strategy here? How could we cover the edge cases?'",
        explanation:
          "In mentoring, asking open-ended coaching questions is more effective for long-term growth and collaboration than simply giving commands or direct criticism.",
      },
      {
        incorrect: "Ineffective: 'Your change might affect performance.'",
        correct:
          "More Effective: 'I'm wondering if this change might have an impact on performance. Have you had a chance to benchmark it?'",
        explanation:
          "Good feedback is specific and prompts action or further investigation. Framing it as a question ('Have you benchmarked it?') is more collaborative than a direct statement.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "To effectively mentor a new contributor, it is better to ask ___ questions.",
      options: ["yes/no", "open-ended", "closed"],
      answer: "open-ended",
    },
  },
  vocabulary: [
    {
      item: "contributor guide",
      explanation:
        "A document that explains how to contribute to an open-source project.",
      example:
        "Our contributor guide explains how to set up the development environment.",
    },
    {
      item: "onboarding contributors",
      explanation:
        "The process of helping new contributors get started with a project.",
      example:
        "A smooth process for onboarding contributors is key to community growth.",
    },
    {
      item: "knowledge sharing",
      explanation:
        "The activity through which knowledge is exchanged among people in a community.",
      example: "We have a Discord channel for knowledge sharing.",
    },
    {
      item: "mentoring program",
      explanation:
        "A structured program where experienced contributors help guide new ones.",
      example:
        "We are launching a new mentoring program to support our community.",
    },
    {
      item: "code of conduct",
      explanation:
        "A set of rules outlining the social norms and responsibilities of individuals in a community.",
      example:
        "All contributors are expected to abide by the project's code of conduct.",
    },
    {
      item: "technical vision",
      explanation: "The long-term technical direction and goals of a project.",
      example:
        "The steering committee is responsible for defining the technical vision.",
    },
  ],
  scenario:
    "You are the leader of a global open-source project. You are in a meeting with other senior maintainers to review the project's roadmap and discuss improving the onboarding process for new contributors. Propose a new mentoring program.",
  speaking:
    "Role-play: A new contributor has submitted a large pull request that doesn't follow the project's guidelines. Mentor them by explaining the importance of the guidelines (as stated in the contributor guide) and suggesting how they can break their contribution into smaller PRs.",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "step down",
      explanation: "To resign from an important position.",
      example:
        "The original creator has decided to step down and hand over project leadership.",
    },
    {
      item: "take over",
      explanation: "To assume control of something.",
      example:
        "A new steering committee will take over the project's governance.",
    },
  ],
  compoundWords: [
    {
      item: "community building",
      explanation:
        "The process of creating and nurturing a group of people with shared interests or goals.",
      example:
        "Community building is essential for the long-term success of open-source projects.",
    },
    {
      item: "steering committee",
      explanation:
        "A group of people tasked with overseeing the direction of a project or organization.",
      example:
        "The steering committee decided on the project's new governance model.",
    },
  ],
  didYouKnow:
    "Open source software began with the GNU Project (1983) and the Free Software Foundation. The term 'open source' was coined in 1998 during the Netscape browser release.",
  readingActivity: {
    title: "Reading: An OSS Code of Conduct",
    text: "**Our Pledge**\nIn the interest of fostering an open and welcoming environment, we as contributors and maintainers pledge to make participation in our project and our community a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.\n\n**Our Standards**\nExamples of behavior that contributes to creating a positive environment include:\n- Using welcoming and inclusive language\n- Being respectful of differing viewpoints and experiences\n- Gracefully accepting constructive criticism\n- Focusing on what is best for the community",
        comprehensionQuestions: [
      {
        question: "What is the main goal of the Code of Conduct?",
        answer:
          "To make participation a harassment-free and welcoming experience for everyone.",
      },
      {
        question:
          "What is one example of behavior that contributes to a positive environment?",
        answer:
          "Using inclusive language, being respectful, accepting criticism, or focusing on the community.",
      },
  ],
},
}
