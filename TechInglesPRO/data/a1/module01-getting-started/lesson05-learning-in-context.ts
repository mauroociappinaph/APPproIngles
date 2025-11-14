import { Lesson } from '../../../types';

export const lesson05: Lesson = {
    title: "Learning in Context: How Your Brain Works",
    grammar: {
        title: "Explicit vs. Implicit Learning",
        explanation: "Think of your brain as having two ways of learning, like two different processing modes for acquiring a new skill, such as English.\n\n1.  **Top-Down Learning (Explicit)**: This is your analytical brain. You are **taught** a rule, you think about it **consciously**, and then you apply it. It’s like learning a design pattern from a book. It can be slow and **effortful** at first.\n\n2.  **Bottom-Up Learning (Implicit)**: This is your intuitive brain. You learn naturally by seeing patterns in context, without **realizing it**. You learn to **spot** what 'feels right' **instinctively**, much like how you learned your first language. This process makes your language use **smoothly** and **accurately**.",
        usage: "This course is designed to train both systems. We give you explicit rules, but we also provide many contextual examples and accent labs to help your brain absorb the patterns implicitly. The goal is fluency, where English feels automatic.",
        examples: [
            "**Explicit**: The rule says 'add -s for plural'. You learn this rule and then apply it: 'bugs', 'features', 'sprints'.",
            "**Implicit**: You read and hear 'the code **is** running', 'the server **is** down', 'she **is** the designer' hundreds of times. Your brain learns the pattern without thinking about it.",
            "Think about learning a new framework. You can read the documentation (explicit), but you only really **get the hang of it** after writing and reading a lot of code (implicit)."
        ],
        commonMistakes: [
            {
                incorrect: "The code runs accurate.",
                correct: "The code runs accurately.",
                explanation: "Use an adverb (accurately) to describe a verb (runs), not an adjective (accurate)."
            },
            {
                incorrect: "He learns instinctive new patterns.",
                correct: "He instinctively learns new patterns.",
                explanation: "The adverb 'instinctively' should describe the verb 'learns'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "This process makes your language use smoothly and ___.",
            options: ["accurate", "accuracy", "accurately"],
            answer: "accurately"
        }
    },
    vocabulary: [
        { item: "context", explanation: "The situation where a word is used. It helps you understand the meaning.", example: "Learning words in context is more effective than just memorizing lists.", pronunciation: "/ˈkɒntɛkst/" },
        { item: "pattern", explanation: "A thing that happens in a regular and repeated way.", example: "Your brain is a powerful pattern-detection machine.", pronunciation: "/ˈpætərn/" },
        { item: "intuition", explanation: "The ability to understand something instinctively, without the need for conscious reasoning.", example: "After years of experience, a senior developer develops a strong intuition for finding bugs.", pronunciation: "/ˌɪntjuˈɪʃən/" },
        { item: "fluency", explanation: "The ability to speak or write a language easily, smoothly, and accurately.", example: "The goal is not just to know grammar rules, but to achieve fluency.", pronunciation: "/ˈfluːənsi/" },
        { item: "taught", explanation: "(Past tense of 'teach') To be given knowledge or instruction.", example: "In school, I was taught the basic rules of grammar.", pronunciation: "/tɔːt/" },
        { item: "conscious", explanation: "(Adjective) Aware of and responding to one's surroundings; awake.", example: "He made a conscious decision to improve his code.", pronunciation: "/ˈkɒnʃəs/" },
        { item: "realize", explanation: "(Verb) To become fully aware of (something) as a fact; understand clearly.", example: "I didn't realize the server was down.", pronunciation: "/ˈriːəlaɪz/" },
        { item: "instinctively", explanation: "(Adverb) Without conscious thought; by natural instinct.", example: "A senior developer instinctively knows where to look for the bug.", pronunciation: "/ɪnˈstɪŋktɪvli/" },
        { item: "smoothly / accurately", explanation: "(Adverbs) 'Smoothly' means without interruptions or problems. 'Accurately' means correctly, without any mistakes.", example: "The deployment went smoothly and the calculations were accurately reported.", pronunciation: "/ˈsmuːðli/ /ˈækjərətli/" },
        { item: "effortful", explanation: "(Adjective) Requiring a lot of physical or mental effort.", example: "Speaking a new language can be effortful at first.", pronunciation: "/ˈɛfərtfəl/" },
        { item: "spot", explanation: "(Verb) To see, notice, or recognize someone or something that is difficult to detect.", example: "Can you spot the error in this line of code?", pronunciation: "/spɒt/" },
    ],
    scenario: "Explain to a new junior developer why reading a lot of the team's existing code is just as important as reading the official documentation.",
    speaking: "Think about how you learned your first programming language. How much did you learn from tutorials (explicit) versus how much you learned from building projects and seeing examples (implicit)? Both are important.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "top-down", explanation: "Proceeding from the general to the specific.", example: "Learning the theory before practice is a top-down approach." },
        { item: "bottom-up", explanation: "Proceeding from the specific to the general.", example: "Learning from examples to understand a theory is a bottom-up approach." }
    ],
    didYouKnow: "Senior developers can often 'spot' a 'code smell' (a possible problem in code) very fast. It feels like intuition. This is because their brain has implicitly learned from thousands of code examples and automatically recognizes patterns of good and bad code. This is implicit learning in action.",
    readingActivity: {
      title: "Reading: The Two Brains",
      text: "Imagine you have two 'brains' for learning. The Analytical Brain (explicit) is slow, conscious, and effortful. It loves rules and theories. The Intuitive Brain (implicit) is fast, automatic, and works without you realizing it. It loves patterns and examples. When you first learn a language in school, you use your Analytical Brain to memorize grammar. But to become fluent, you need to train your Intuitive Brain. You do this with lots of practice, listening, and reading. The goal is to make English feel as natural and instinctive as your first language.",
      comprehensionQuestions: [
        { question: "Which 'brain' is slow and effortful?", answer: "The Analytical Brain (explicit learning)." },
        { question: "How do you train the 'Intuitive Brain'?", answer: "With lots of practice, listening, and reading." }
      ]
    },
    listeningActivity: {
        title: "Listening: Senior Dev Mentoring",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/a1_m01_l05_listening.mp3",
        transcript: "Junior Dev: 'I don't understand, how do you know this code is wrong? It works.' \nSenior Dev: 'That's a good question. It's... a feeling. I've just seen this pattern lead to bugs hundreds of time before. That's the implicit part of learning to code. The explicit part is knowing the name for it: it's called a 'race condition'. Let's talk about what that is.'",
        comprehensionQuestions: [
            { question: "What does the Senior Dev call his ability to see the wrong code?", answer: "A feeling." },
            { question: "What is the 'explicit' part of the knowledge, according to the Senior Dev?", answer: "Knowing the name for the pattern ('race condition')." }
        ]
    },
    functionalChunks: {
        title: "Functional Chunks: Talking About Learning",
        chunks: [
            { chunk: "I'm starting to get the hang of it.", usage: "To say you are beginning to understand or become competent at a new skill." },
            { chunk: "I learn best by doing.", usage: "A phrase to say that you learn well from practice, not just theory." },
            { chunk: "It's starting to click.", usage: "An informal way to say you are beginning to understand something." },
        ]
    }
};