import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "Public Speaking & Corporate Storytelling",
    grammar: {
        title: "Rhetorical Devices, Narrative Structures & Provocative Questions",
        explanation: "Use rhetorical devices to make your presentations more engaging and memorable. For corporate storytelling, structure your talk as a narrative: establish a problem (the 'villain'), introduce your project as the solution (the 'hero'), and end with an inspiring vision for the future. Use rhetorical questions to provoke thought and guide the audience to your conclusion.",
        examples: [
            "Our new system is faster, more secure, and more reliable. (Rule of Three)",
            "Imagine a world where data privacy is not a concern. Well, we are building it. (Visionary Framing)",
            "Our architecture is like a city's subway system... (Analogy)",
            "Is innovation about technology, or is it about people? (Rhetorical Question)"
        ],
        commonMistakes: [
            {
                incorrect: "Ineffective: 'Our new system is fast, secure, and reliable.'",
                correct: "More Effective: 'Our system is not just fast, it's instant. It's not just secure, it's a fortress. It's not just reliable, it's an unwavering ally.'",
                explanation: "While the first sentence is correct, using rhetorical devices like parallelism and metaphor makes the message more memorable and persuasive."
            },
            {
                incorrect: "Ineffective: 'Here are the new features.'",
                correct: "More Effective: 'So, what does this mean for you, the developer? It means less time debugging and more time creating.'",
                explanation: "Simply listing features is less engaging. Framing them as the answer to the audience's problems, often introduced by a rhetorical question, is more powerful."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Presenting key points in groups of three is a rhetorical device known as ___.",
            options: ["Analogy", "The Rule of Three", "Visionary Framing"],
            answer: "The Rule of Three"
        }
    },
    vocabulary: [
        { item: "drive alignment", explanation: "To ensure that different groups in an organization are working towards the same goal.", example: "My goal is to drive alignment between the product and engineering teams." },
        { item: "empower teams", explanation: "To give teams the autonomy and resources to make their own decisions.", example: "We need to empower our teams to take ownership of their work." },
        { item: "foster innovation", explanation: "To create an environment where new ideas and creativity can flourish.", example: "As leaders, our job is to foster a culture of innovation." },
        { item: "slide deck", explanation: "The set of slides used in a presentation (e.g., PowerPoint, Google Slides).", example: "Can you send me the slide deck?" },
        { item: "keynote", explanation: "La charla principal en una conferencia.", example: "She is giving the keynote speech at the event." },
        { item: "Q&A session", explanation: "Un período de tiempo para que la audiencia haga preguntas.", example: "There will be a Q&A session after the presentation." },
    ],
    scenario: "Preparar y dar una charla técnica en una conferencia internacional o un 'all-hands meeting' de la empresa con un discurso inspiracional.",
    speaking: "Good morning everyone. Today, I want to talk about how we can foster innovation. We can achieve this through three key actions: empowering our teams, driving alignment on our vision, and celebrating experimentation.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "carry out", explanation: "Realizar o completar una tarea o plan.", example: "We need to carry out more research before we start." },
        { item: "wrap up", explanation: "Concluir o resumir.", example: "To wrap up, I'd like to summarize the main points." },
        { item: "get across", explanation: "Comunicar una idea con éxito.", example: "I tried to get my point across, but I don't think they understood." },
    ],
    compoundWords: [
        { item: "speaking slot", explanation: "El tiempo asignado para tu charla en un evento.", example: "I got a 30-minute speaking slot at the conference." }
    ],
    didYouKnow: "The 'Rule of Three' is a powerful principle in public speaking because the human brain is good at recognizing and remembering patterns of three. It feels complete and satisfying. Many famous quotes and marketing slogans use it, like 'Veni, vidi, vici' (I came, I saw, I conquered) or 'Just Do It'.",
    functionalChunks: {
        title: "Functional Chunks: Inspirational Speaking",
        chunks: [
            { chunk: "We are at a pivotal moment...", usage: "To create a sense of importance and urgency." },
            { chunk: "This is not just about [technology]; it's about [human impact].", usage: "To connect a technical topic to a higher purpose." },
            { chunk: "The journey ahead will be challenging, but I am confident that...", usage: "To acknowledge difficulty while inspiring confidence." },
            { chunk: "Let's build the future, together.", usage: "A classic, powerful call to action." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "Jessica, Developer Advocate from New York",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m16_l01_accent_us.mp3",
        transcript: "Welcome everyone. In my presentation today, I'll be using an analogy to explain this concept. We'll have a Q&A session at the end, so please hold your questions."
      },
      {
        accent: "British English (UK)",
        speakerBio: "Simon, Conference Speaker from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m16_l01_accent_uk.mp3",
        transcript: "To wrap up, I want to leave you with three key takeaways. My goal was to get across the importance of readable code. I'll share the slide deck afterwards."
      },
      {
        accent: "German English (DE)",
        speakerBio: "Claudia, Researcher from Munich",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m16_l01_accent_de.mp3",
        transcript: "Good morning. My audience today is technical, so I will go into detail. The presentation is 30 minutes. Then we have time for questions."
      }
    ],
    readingActivity: {
        title: "Reading: Excerpt from a Keynote Speech",
        text: "Good morning. We are at a pivotal moment in our industry. For years, we have faced a common enemy: complexity. It slows us down, it creates bugs, and it stifles innovation. But what if we could fight back?\n\nToday, I want to talk about three things: a new tool, a new mindset, and a new future. Our new platform is like a superhighway, bypassing the traffic jams of legacy code. This is not just about technology; it's about empowering our developers to create, not just maintain. So I ask you: are you ready to build the future with us?",
        comprehensionQuestions: [
            { question: "What rhetorical device does the speaker use to structure their talk?", answer: "The Rule of Three ('a new tool, a new mindset, and a new future')." },
            { question: "What does the speaker use a rhetorical question for at the end?", answer: "To engage the audience and create an inspiring call to action." }
        ]
    }
};