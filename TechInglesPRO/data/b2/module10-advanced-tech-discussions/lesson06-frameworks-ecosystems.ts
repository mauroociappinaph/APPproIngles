import { Lesson } from '../../../types';

export const lesson06: Lesson = {
    title: "Frameworks & Ecosystems",
    grammar: {
        title: "Comparatives for Justification",
        explanation: "Usa adjetivos comparativos para justificar decisiones técnicas al comparar diferentes herramientas o frameworks.\n\n- 'React has a **larger** community.'\n- 'Svelte is arguably **easier** to learn.'\n- 'The documentation for Vue is **more comprehensive**.'",
        examples: [
            "Angular is **more opinionated** than React, which gives you less flexibility but more structure.",
            "The ecosystem around this library is **less mature**, so finding help might be **harder**.",
            "From a performance perspective, SolidJS is **faster** than most of its competitors."
        ],
        commonMistakes: [
            {
                incorrect: "Angular is opinionateder than React.",
                correct: "Angular is more opinionated than React.",
                explanation: "For long adjectives with multiple syllables (like 'opinionated'), use 'more' to form the comparative, not '-er'."
            },
            {
                incorrect: "This is more better.",
                correct: "This is better.",
                explanation: "'Better' is an irregular comparative for 'good'. You don't need to add 'more'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "From a performance perspective, SolidJS is ___ than most of its competitors.",
            options: ["fast", "more fast", "faster"],
            answer: "faster"
        }
    },
    vocabulary: [
        { item: "ecosystem", explanation: "La colección de herramientas, librerías y comunidades que rodean a una tecnología principal.", example: "The rich ecosystem is one of the main reasons we chose React." },
        { item: "community", explanation: "El grupo de personas que usan y contribuyen a una tecnología.", example: "A strong community means it's easier to find solutions to problems." },
        { item: "tooling", explanation: "El conjunto de herramientas de software que los desarrolladores utilizan para crear un producto (e.g., linters, build tools, debuggers).", example: "The tooling for this new framework is still not very mature." },
        { item: "framework", explanation: "(Recycled) Una plataforma para desarrollar aplicaciones de software.", example: "Choosing the right framework is a critical decision." },
        { item: "library", explanation: "(Recycled) Una colección de código pre-escrito.", example: "We can use a library for the charts instead of building them from scratch." },
        { item: "Could you repeat that?", explanation: "Pide que repitan el nombre de un framework o una comparación.", example: "A: 'Svelte has better performance.' B: 'Sorry, could you repeat the name of that framework?'" },
        { item: "Could you spell that?", explanation: "Pide que deletreen el nombre de un framework o librería.", example: "A: 'We could use 'Svelte'.' B: 'Could you spell that?'" },
        { item: "What does 'ecosystem' mean?", explanation: "Pide la definición de un término de alto nivel al comparar tecnologías.", example: "You said React has a larger 'ecosystem'. What does that include?" }
    ],
    scenario: "Estás en una reunión para decidir qué framework de frontend usar para un nuevo proyecto. Compara dos opciones (e.g., React vs. Svelte) y argumenta a favor de una basándote en su ecosistema.",
    speaking: "While Svelte might be faster, React has a much larger ecosystem. This means there are more libraries, better tooling, and a bigger community to get support from, which makes it a safer choice for a large project.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "buy into", explanation: "(Recycled) Aceptar y apoyar una idea.", example: "The whole team needs to buy into the choice of framework." },
        { item: "weigh up", explanation: "(Recycled) Considerar los pros y contras.", example: "We need to weigh up the learning curve against the long-term benefits." }
    ],
    compoundWords: [
        { item: "learning curve", explanation: "(Recycled) La velocidad con la que alguien aprende algo nuevo.", example: "The framework has a steep learning curve, which could slow down new developers." }
    ],
    didYouKnow: "The difference between a framework and a library is often described as 'The Hollywood Principle: Don't call us, we'll call you.' With a library, you call its functions. With a framework, it calls your code at the appropriate time. This concept is also known as 'Inversion of Control'.",
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Brian, Frontend Developer from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l06_accent_us.mp3",
        transcript: "React's ecosystem is just way more mature. The tooling is better and the community is larger. It's a safer bet for a big project."
      },
      {
        accent: "British English (London)",
        speakerBio: "Susan, Tech Lead from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l06_accent_uk.mp3",
        transcript: "I'd argue the learning curve is gentler with Vue. The documentation is also more comprehensive, which makes onboarding new developers easier."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Stefan, Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l06_accent_de.mp3",
        transcript: "This new framework has a smaller community, so it is harder to find help. The ecosystem is less developed."
      }
    ],
    readingActivity: {
        title: "Reading: Framework Debate",
        text: "Lead Dev: 'So, Framework X or Framework Y?'\n\nDev A: 'I prefer Framework X. The community is **larger**, so it's **easier** to find help. The ecosystem is also **more mature**.'\n\nDev B: 'I disagree. Framework Y is **newer**, but it's much **faster** and the code is **cleaner**. Its learning curve is **less steep** than Framework X's.'\n\nLead Dev: 'That's a good point. The developer experience is **better** with Y. But is the tooling as good? A **more comprehensive** set of tools makes development **more efficient** in the long run. It's a difficult trade-off.'",
        comprehensionQuestions: [
            { question: "What are the two main advantages of Framework X, according to Dev A?", answer: "It has a larger community and a more mature ecosystem." },
            { question: "According to Dev B, what makes Framework Y better?", answer: "It's faster, the code is cleaner, and its learning curve is less steep." }
        ]
    }
};