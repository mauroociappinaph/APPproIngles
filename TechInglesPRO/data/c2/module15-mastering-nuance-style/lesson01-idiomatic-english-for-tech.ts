import { Lesson } from "@/types"

export const lesson01: Lesson = {
  title: "Idiomatic English & Register",
  difficulty: "Advanced",
  grammar: {
    title: "Understanding Idioms & Register",
    explanation:
      "Mastery involves understanding both idioms (phrases with non-literal meanings) and **register** (the level of formality). The tech world uses a wide spectrum of registers.\n\n- **Formal**: Official documentation, reports.\n- **Neutral**: Everyday emails, team meetings.\n- **Informal/Slang**: Casual chats with close colleagues (e.g., on Slack).",
    examples: [
      "We need a feature that can really **move the needle** (Idiom).",
      "**LGTM**, let's ship it. (Slang)",
      "Let's focus on the **low-hanging fruit** first to get a quick win. (Idiom)",
    ],
    commonMistakes: [
      {
        incorrect: "Dear Sir, LGTM, let's ship it.",
        correct:
          "Dear Mr. Smith, The changes look good. I have approved the pull request and we can proceed with the deployment.",
        explanation:
          "This is a register clash. Mixing informal slang ('LGTM', 'ship it') with a formal salutation is unprofessional.",
      },
      {
        incorrect:
          "(In a casual chat) Colleague: 'Hey, is the PR ready?' You: 'I am writing to inform you that the pull request has been finalized.'",
        correct:
          "(In a casual chat) Colleague: 'Hey, is the PR ready?' You: 'Yep, it's ready to go!'",
        explanation:
          "This is another register mismatch. Using overly formal language in a casual context can sound robotic or even sarcastic.",
      },
    ],
    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "Which of the following is an example of informal slang used in tech?",
      options: [
        "Proceed with the deployment.",
        "LGTM, let's ship it.",
        "The changes have been approved.",
      ],
      answer: "LGTM, let's ship it.",
    },
  },
  vocabulary: [
    {
      item: "to ship",
      explanation: "(Slang) To release a product or feature.",
      example: "Let's fix this last bug and ship it!",
    },
    {
      item: "LGTM",
      explanation:
        "(Slang) Acronym for 'Looks Good To Me', commonly used in code reviews.",
      example: "The code changes seem fine. LGTM!",
    },
    {
      item: "Yak shaving",
      explanation:
        "(Slang) Working on a series of unrelated sub-tasks before you can complete your main task.",
      example:
        "I wanted to update a dependency, but I've been yak shaving for hours.",
    },
    {
      item: "Bikeshedding",
      explanation:
        "(Slang) Wasting time on trivial details while ignoring important ones.",
      example:
        "We're arguing about button colors again. This is total bikeshedding.",
    },
    {
      item: "grunts",
      explanation:
        "(Slang, Derogatory) A pejorative term for low-level workers who do boring, repetitive tasks. This is highly unprofessional and should never be used in the workplace.",
      example:
        "Referring to junior developers as 'the grunts' creates a toxic and disrespectful environment.",
      pronunciation: "/ɡrʌnts/",
    },
    {
      item: "to ditch",
      explanation:
        "(Slang) To get rid of, abandon, or stop doing something because you no longer want it.",
      example:
        "The original plan was too complex, so we ditched it and started over.",
      pronunciation: "/dɪtʃ/",
    },
    {
      item: "on the same page",
      explanation: "(Idiom) To have a shared understanding.",
      example: "Let's make sure we're all on the same page.",
    },
    {
      item: "reinvent the wheel",
      explanation:
        "(Idiom) Wasting time creating something that already exists.",
      example:
        "We don't need to reinvent the wheel; there's a library for that.",
    },
    {
      item: "pigheaded",
      explanation:
        "(Informal Adjective) Stubbornly refusing to change one's opinion.",
      example:
        "He's being pigheaded about the refactor; he refuses to listen to any other suggestions.",
      pronunciation: "/ˈpɪɡˌhɛdɪd/",
    },
    {
      item: "dreadful",
      explanation: "(Adjective) Extremely bad or unpleasant.",
      example: "The code quality in this legacy module is absolutely dreadful.",
      pronunciation: "/ˈdrɛdfəl/",
    },
    {
      item: "ripping",
      explanation:
        "(Archaic Slang) An old British slang term for 'excellent'. You might see it in old movies, but it's not used in modern professional contexts.",
      example:
        "'A ripping good show!' he said, an expression no one had used since the 1950s.",
      pronunciation: "/ˈrɪpɪŋ/",
    },
    {
      item: "pipeline",
      explanation: "(Recycled) A series of automated steps.",
      example:
        "Saying 'The build broke' is more common than 'There is a failure in the CI/CD pipeline'.",
    },
    {
      item: "Could you repeat that idiom?",
      explanation: "Pide que repitan una expresión idiomática que no conoces.",
      example:
        "A: 'We need to focus on the low-hanging fruit.' B: 'Sorry, could you repeat that idiom?'",
    },
    {
      item: "Could you spell 'bikeshedding'?",
      explanation:
        "Pide que deletreen un término de jerga que es nuevo para ti.",
      example:
        "I've never seen that written down. Could you spell 'bikeshedding'?",
    },
    {
      item: "What does 'yak shaving' mean?",
      explanation:
        "Pide el significado de una expresión de jerga que no es obvia por el contexto.",
      example: "I've never heard that before. What does 'yak shaving' mean?",
    },
  ],
  scenario:
    "You need a colleague to review your code. First, write a formal email request. Then, write the same request as a casual Slack message using slang like 'PR' and 'take a peek'.",
  speaking:
    "Translate this formal request into casual developer slang: 'Could you please review my pull request at your earliest convenience?' Now, translate this slang message into a formal email: 'Yo, can u peep my PR? LGTM it when u have a sec.'",
  speakingPracticeMode: "conversation",
  phrasalVerbs: [
    {
      item: "nerd out",
      explanation:
        "(Slang) To discuss a technical topic with great enthusiasm and detail.",
      example: "We started nerding out about different database technologies.",
    },
    {
      item: "kick off",
      explanation: "(Informal) To start something, like a project or meeting.",
      example: "Let's kick off the sprint planning meeting.",
    },
    {
      item: "stand someone up",
      explanation:
        "(Informal) To fail to meet someone you had arranged to see.",
      example:
        "My pair-programming partner stood me up, so I couldn't finish the task.",
      pronunciation: "/stænd ʌp/",
    },
    {
      item: "rose again",
      explanation:
        "(Poetic/Literary) To return to a strong position after a defeat or a period of weakness. Used metaphorically.",
      example:
        "After the major outage, the system rose again once the hotfix was deployed.",
      pronunciation: "/roʊz əˈɡɛn/",
    },
  ],
  compoundWords: [
    {
      item: "code smell",
      explanation:
        "A surface-level indicator in code that might reveal a deeper problem.",
      example: "A very long function is a classic code smell.",
    },
    {
      item: "edge case",
      explanation:
        "A problem that occurs only at an extreme operating parameter.",
      example: "We need to write a test for that edge case.",
    },
  ],
  didYouKnow:
    "Developer Joke Translation: 'Why do programmers prefer dark mode? Because light attracts bugs!' This is a pun. 'Bugs' refers to both insects (attracted to light) and errors in code. Understanding this requires both linguistic and technical context.",
  pronunciationClinic: {
    title: "Pronunciation Clinic: Intonation for Impact",
    explanation:
      "Your intonation (the rise and fall of your voice) can change your message from a simple statement to a persuasive argument. When presenting an idea, use rising intonation to create interest and falling intonation to state a confident conclusion.",
    examples: [
      {
        term: "Rising Intonation ↗",
        phonetic:
          "When presenting an idea, use rising intonation to create interest... ↗",
        tip: "Use a rising tone to engage your audience and build curiosity.",
      },
      {
        term: "Falling Intonation ↘",
        phonetic: "And that's why this is the best approach. ↘",
        tip: "Use a falling tone to signal a firm conclusion, showing confidence in your statement.",
      },
    ],
  },
  globalAccentLab: [
    {
      accent: "American English (US)",
      speakerBio: "Dave, Senior Engineer from Austin, Texas",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m15_l01_accent_us.mp3",
      transcript:
        "Alright, let's not reinvent the wheel here. There's already a library for that. Let's focus on the low-hanging fruit to move the needle this quarter.",
    },
    {
      accent: "British English (UK)",
      speakerBio: "Charlotte, Lead Developer from Manchester",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m15_l01_accent_uk.mp3",
      transcript:
        "We keep arguing about the button colour. This is classic bikeshedding. Can we please make sure we're all on the same page about the architecture first?",
    },
    {
      accent: "German English (DE)",
      speakerBio: "Frank, Developer from Berlin",
      audioSrc:
        "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m15_l01_accent_de.mp3",
      transcript:
        "I checked your pull request. Looks good to me. I will approve it, then we can ship this feature today.",
    },
  ],
  readingActivity: {
    title: "Reading: A Tale of Two Requests",
    text: "**Request 1: Formal Email**\nSubject: Request for Code Review: Feature #5821\n\nHi Sarah,\n\nI hope you're well.\n\nI have just completed the implementation for feature #5821. Would you be available to conduct a code review at your earliest convenience? The pull request is linked below.\n\nThank you for your time.\n\nBest regards,\nAlex\n\n**Request 2: Informal Slack Message**\n\nHey @Sarah, got a sec? Just pushed the PR for #5821. Can you take a look when you're free? No rush. LGTM when you can. Cheers!",
        comprehensionQuestions: [
      {
        question:
          "What does 'at your earliest convenience' mean in the formal email?",
        answer:
          "It's a polite, formal way of saying 'as soon as you are able'.",
      },
      {
        question:
          "What two pieces of slang/jargon are used in the informal message?",
        answer: "'PR' (for Pull Request) and 'LGTM' (Looks Good To Me).",
      },
  ],
},
}
