import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Describing Experience",
    grammar: {
        title: "Present Perfect Continuous",
        explanation: "Se usa para enfatizar la duración de una acción que comenzó en el pasado y continúa hasta el presente. Estructura: have/has been + [verbo]-ing.",
        examples: ["I **have been working** as a developer for five years.", "She **has been learning** Go for the past few months.", "We **have been using** this framework since the project started."],
        commonMistakes: [
            {
                incorrect: "I am working as a developer for five years.",
                correct: "I have been working as a developer for five years.",
                explanation: "To emphasize the duration of an activity that started in the past and continues to the present, use the Present Perfect Continuous, not the Present Continuous."
            },
            {
                incorrect: "She has been learn Go for the past few months.",
                correct: "She has been learning Go for the past few months.",
                explanation: "The structure is 'has been' + the -ing form of the verb (gerund)."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "I ___ as a developer for five years.",
            options: ["am working", "have been working", "was working"],
            answer: "have been working"
        }
    },
    vocabulary: [
        { item: "career path", explanation: "La progresión de tu carrera profesional a lo largo del tiempo.", example: "I'm looking for a company with a clear career path for developers." },
        { item: "skill set", explanation: "El conjunto de tus habilidades y conocimientos.", example: "My skill set includes JavaScript, Python, and cloud technologies." },
        { item: "achievement", explanation: "Un logro o algo que has conseguido con éxito.", example: "My biggest achievement was optimizing the database." },
        { item: "tech stack", explanation: "El conjunto de tecnologías utilizadas para construir una aplicación.", example: "Our tech stack includes React, Node.js, and a PostgreSQL database." },
        { item: "milestone", explanation: "(Recycled) A significant point in a project.", example: "A key achievement was delivering a major milestone ahead of schedule." },
        { item: "to get a foot in the door", explanation: "(Idiom) To get an initial opportunity or entry-level position in a company or industry, which could lead to better opportunities later.", example: "I took the internship to get a foot in the door at a major tech company." }
    ],
    scenario: "Responder a la pregunta 'Tell me about your experience' en una entrevista de trabajo.",
    speaking: "I have been working as a backend developer for the last three years. Recently, I have been focusing on cloud architecture and DevOps.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "deal with", explanation: "Manejar o encargarse de una situación o problema.", example: "In my last role, I had to deal with legacy systems." },
        { item: "work on", explanation: "Estar ocupado o involucrado en una tarea o proyecto.", example: "I have worked on several large-scale projects." },
        { item: "step up", explanation: "Asumir más responsabilidad.", example: "I'm ready to step up and take on a leadership role." },
        { item: "move on", explanation: "Dejar un trabajo para empezar uno nuevo.", example: "I decided to move on to a new company to face new challenges." },
    ],
    didYouKnow: "Behavioral interviews became popular after research by Harvard and Google showed they predicted job performance 2x better than traditional interviews. Behavioral interviews became popular after research by Harvard and Google showed they predicted job performance 2x better than traditional interviews. Behavioral interviews became popular after research by Harvard and Google showed they predicted job performance 2x better than traditional interviews. Functional Chunks: Nailing the Interview In my previous role, I was responsible for...",
            { chunk: "I have extensive experience in...", usage: "To highlight your key skills." },
            { chunk: "One of my key achievements was when I...", usage: "To provide a concrete example of your success (STAR method)." },
            { chunk: "I'm passionate about... and I'm looking for a role where I can...", usage: "To connect your interests with the job opportunity." },
            { chunk: "I'm eager to contribute my skills in [skill] to your team.", usage: "To show enthusiasm and direct value." }
        ]
    },
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "John, Hiring Manager from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m12_l01_accent_us.mp3",
        transcript: "So, it says here you've been working at your current company for three years. Can you tell me about your achievements in that role?"
      },
      {
        accent: "British English (London)",
        speakerBio: "Fiona, Recruiter from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m12_l01_accent_uk.mp3",
        transcript: "I see from your CV you've been using Python for a while. What's the tech stack you've been working with most recently?"
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Sven, Interviewer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m12_l01_accent_de.mp3",
        transcript: "So, you have been a developer for five years. Please tell me about your skill set and what you have been working on."
      }
    ],
    readingActivity: {
        title: "Reading: An Interview",
        text: "Interviewer: 'So, tell me about your experience.'\n\nCandidate: 'Well, I **have been working** as a frontend developer for five years. For the last two years, I **have been focusing** mainly on React and TypeScript.'\n\nInterviewer: 'Interesting. What about your current role?'\n\nCandidate: 'At my current company, I **have been leading** the development of a new design system. It has been a great experience. We **have been using** Storybook for component documentation. Before this, I worked at a startup where I learned a lot about agile development.'",
        comprehensionQuestions: [
            { question: "How long has the candidate been working as a frontend developer?", answer: "For five years." },
            { question: "What has the candidate been leading at their current company?", answer: "The development of a new design system." }
        ]
    }
};