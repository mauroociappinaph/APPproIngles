import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Tools of the Trade",
    grammar: {
        title: "Articles, Comparatives & Preferences",
        explanation: "Use **articles** (a/an, the) for tools. Use **comparatives** to compare them ('-er' for short adjectives, 'more' for long adjectives). Use verbs like **like**, **don't like**, and **prefer** to state your opinion.\n\n- **better/worse** are irregular comparatives (good -> better, bad -> worse).",
        usage: "Use this language to discuss and justify your choice of tools. 'I **prefer** VS Code because it's **faster than** Atom.'",
        examples: [
            "I use **a** code editor. **The** editor is VS Code.",
            "VS Code is **faster than** Sublime Text.",
            "This framework is **more popular** than the old one.",
            "I **like** this IDE, but I **prefer** using a simple text editor.",
            "My new laptop is **better than** my old one."
        ],
        commonMistakes: [
            {
                incorrect: "VS Code is more fast than Sublime Text.",
                correct: "VS Code is faster than Sublime Text.",
                explanation: "For short, one-syllable adjectives like 'fast', add '-er' to make the comparative form."
            },
            {
                incorrect: "I use code editor.",
                correct: "I use a code editor.",
                explanation: "When talking about a singular, non-specific countable noun (like 'editor'), you need to use an article like 'a' or 'an'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "This framework is ___ than the old one.",
            options: ["popular", "more popular", "most popular"],
            answer: "more popular"
        }
    },
    vocabulary: [
        { item: "tools of the trade", explanation: "(Expresión idiomática) Las herramientas y habilidades especiales que necesitas para hacer tu trabajo.", example: "A good code editor and Git are essential tools of the trade for a developer.", pronunciation: "/ˌtuːlz əv ðə ˈtreɪd/" },
        { item: "IDE (Integrated Development Environment)", explanation: "Un programa que provee herramientas completas para el desarrollo de software, como un editor de código, debugger, etc.", example: "My favorite IDE is IntelliJ.", pronunciation: "/ˌaɪ iː ˈdiː/" },
        { item: "repository", explanation: "Un lugar centralizado donde se almacena y gestiona el código, usualmente con control de versiones.", example: "The code is in a Git repository.", pronunciation: "/rɪˈpɒzɪtəri/" },
        { item: "framework", explanation: "Una plataforma para desarrollar aplicaciones de software. Provee una estructura sobre la cual construir.", example: "We use the React framework for our frontend.", pronunciation: "/ˈfreɪmwɜːrk/" },
        { item: "API (Application Programming Interface)", explanation: "Un conjunto de reglas que permite que diferentes aplicaciones se comuniquen entre sí.", example: "We need to integrate with a third-party API.", pronunciation: "/ˌeɪ piː ˈaɪ/" },
        { item: "version control", explanation: "Un sistema que registra cambios en archivos a lo largo del tiempo (e.g., Git).", example: "We use Git for version control.", pronunciation: "/ˈvɜːrʒən kənˈtroʊl/" },
        { item: "library", explanation: "Una colección de código pre-escrito que puedes usar en tus propios proyectos.", example: "I'm using a library for the charts.", pronunciation: "/ˈlaɪbrəri/" },
        { item: "like / don't like", explanation: "To enjoy or not enjoy something.", example: "I like using this framework." },
        { item: "prefer", explanation: "To like one thing more than another.", example: "I prefer dark mode over light mode." },
        { item: "What does 'IDE' stand for?", explanation: "Pide el significado de un acrónimo.", example: "You said you use an IDE. What does 'IDE' stand for?" }
    ],
    scenario: "Compare two tech tools you use and explain your preference.",
    speaking: "I use VS Code as my IDE. I think it's better than other editors because it is faster and has more extensions. I also like its integrated terminal.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "stand for", explanation: "Significar o representar (usado para acrónimos).", example: "The acronym 'API' stands for 'Application Programming Interface'.", pronunciation: "/stænd fɔːr/" },
        { item: "plug in", explanation: "Conectar un dispositivo a una fuente de energía o a otro dispositivo.", example: "I need to plug in my laptop." },
        { item: "set up", explanation: "Instalar y configurar un nuevo dispositivo o software.", example: "I'm setting up a new development environment." },
    ],
    compoundWords: [],
    didYouKnow: "The difference between a 'framework' and a 'library' is a key concept. With a library, *you* call the code (e.g., `myChart = new ChartLibrary()`). With a framework, *it* calls your code (the framework tells your component when to render). This is called 'Inversion of Control'."
};
