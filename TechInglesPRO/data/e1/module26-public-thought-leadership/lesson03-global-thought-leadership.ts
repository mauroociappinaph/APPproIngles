import { Lesson } from "../../../types"

export const lesson03: Lesson = {
  title: "Viral Content & Influencer Strategy",
  grammar: {
    title: "Language for Amplification & Influence",
    explanation:
      "Creating viral content requires a 'signature voice' and an understanding of what makes content shareable. The language is often confident, opinionated, and uses strong hooks to capture attention immediately. It's about crafting a message that others want to amplify.",
    examples: [
      "This is the one principle you need to understand about scalable systems.",
      "Here's the uncomfortable truth about our industry.",
      "My thesis is simple: the future of coding is no-code.",
    ],
    commonMistakes: [
      {
        incorrect: "Ineffective: 'I think this is a principle about systems.'",
        correct:
          "More Effective: 'This is the one principle you need to understand about scalable systems.'",
        explanation:
          "To build a thought leadership voice, use strong, declarative statements. Avoid weak hedging like 'I think' or 'maybe' when you want to make an impact.",
      },
      {
        incorrect: "Ineffective: 'There is a truth about our industry.'",
        correct:
          "More Effective: 'Here's the uncomfortable truth about our industry.'",
        explanation:
          "A strong hook is essential for viral content. Posing something as a 'secret' or an 'uncomfortable truth' creates curiosity and encourages sharing.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question: "To make content more 'viral', you should use a ___.",
      options: ["weak hedge", "strong hook", "formal closing"],
      answer: "strong hook",
    },
  },
  vocabulary: [
    {
      item: "influencer",
      explanation:
        "An individual who has the power to affect purchase decisions of others because of their authority, knowledge, position, or relationship with their audience.",
      example: "He is a major influencer in the open-source community.",
    },
    {
      item: "platform",
      explanation:
        "The medium used to communicate a message (e.g., Twitter, a blog, a podcast).",
      example:
        "You need to choose the right platform for your target audience.",
    },
    {
      item: "viral content",
      explanation:
        "A piece of content that spreads rapidly through a population by being frequently shared.",
      example: "His post on LinkedIn became viral content overnight.",
    },
    {
      item: "amplification",
      explanation:
        "The process of increasing the reach and visibility of a message.",
      example: "Retweets from other influencers led to massive amplification.",
    },
    {
      item: "signature voice",
      explanation:
        "A unique and recognizable style of communication that distinguishes a thought leader.",
      example: "Her direct, no-nonsense writing style is her signature voice.",
    },
    {
      item: "insights",
      explanation:
        "(Recycled) Deep, non-obvious understanding of a topic, which is often the core of viral content.",
      example: "The post went viral because it was full of fresh insights.",
    },
  ],
  scenario:
    "You have a strong opinion about an industry trend. Craft a short, impactful post for a platform like Twitter or LinkedIn designed for maximum amplification. Include a strong hook and a clear, arguable thesis.",
  speaking:
    "Practice delivering a 30-second 'hot take' on a popular technology. Your goal is to be concise, confident, and memorable, showcasing your signature voice.",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [
    {
      item: "cut through the noise",
      explanation:
        "To be heard or noticed in a situation where many people are trying to get attention.",
      example:
        "To create viral content, your message needs to cut through the noise.",
    },
  ],
  compoundWords: [
    {
      item: "thought leader",
      explanation:
        "An individual who is recognized as an authority in a specialized field and whose expertise is sought and often rewarded.",
      example: "She has established herself as a thought leader in AI ethics.",
    },
    {
      item: "social media",
      explanation:
        "Websites and applications that enable users to create and share content or participate in social networking.",
      example: "His posts on social media reached millions of people.",
    },
    {
      item: "keynote speaker",
      explanation:
        "A person who delivers the main speech or presentation at a conference or event.",
      example:
        "The conference featured a keynote speaker from a major tech company.",
    },
  ],
  didYouKnow:
    "The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. thought leader",
  readingActivity: {
    title: "Reading: A 'Viral' LinkedIn Post",
    text: "**Hot take 🔥: 90% of your unit tests are a waste of time.**\n\nI know, it's controversial. But here's the uncomfortable truth: we spend weeks writing tests for code that rarely changes, while the most critical, complex parts of our system have almost no test coverage.\n\nMy thesis is simple: we need to shift from 'test everything' to 'test what matters'. Focus on integration tests for critical user flows, not on testing every single function in isolation.\n\nThis is the one principle you need to understand to truly be effective. It will cut through the noise of testing dogma.\n\nAgree? Disagree? Let me know in the comments.",
        comprehensionQuestions: [
      {
        question:
          "What is the 'strong hook' the author uses to start the post?",
        answer:
          "A controversial 'hot take': '90% of your unit tests are a waste of time'.",
      },
      {
        question: "What is the author's simple, arguable thesis?",
        answer:
          "That teams should shift from 'test everything' to 'test what matters', focusing on integration tests.",
      },
  ],
},
}
