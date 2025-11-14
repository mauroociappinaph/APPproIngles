import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "AI Responsibility",
    grammar: {
        title: "Modal Verbs of Obligation",
        explanation: "Usa verbos modales para hablar de deberes y responsabilidades.\n**must/have to**: obligación fuerte ('We **must** prevent misuse.').\n**should**: recomendación fuerte u obligación moral ('We **should** be transparent.').\n**ought to**: similar a 'should', más formal.",
        examples: ["Companies **must be** accountable for their AI systems.", "We **have to** ensure the model is fair.", "Developers **should consider** the ethical implications of their work."],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To express a strong, non-negotiable obligation, you should use the modal verb ___.",
            options: ["should", "could", "must"],
            answer: "must"
        }
    },
    vocabulary: [
        { item: "accountability", explanation: "La responsabilidad por tus acciones.", example: "There needs to be clear accountability when an AI system makes a mistake." },
        { item: "fairness", explanation: "Trato justo y equitativo, sin favoritismos ni discriminación.", example: "Fairness is a critical aspect of responsible AI." },
        { 
            item: "algorithmic bias", 
            explanation: "Errores sistemáticos en un sistema de IA que crean resultados injustos. A menudo se origina a partir de datos de entrenamiento sesgados (p. ej., un modelo de contratación entrenado con datos históricos de un campo dominado por hombres) o un diseño de algoritmo defectuoso. Las consecuencias pueden ser graves, reforzando las desigualdades sociales. Las estrategias de mitigación incluyen el uso de conjuntos de datos diversos y representativos, la auditoría de los modelos para garantizar la equidad y la implementación de medidas de transparencia.", 
            example: "An example of algorithmic bias is a facial recognition system that is less accurate for women and people of color because it was primarily trained on images of white men." 
        },
        { item: "algorithm", explanation: "Un proceso o conjunto de reglas a seguir en cálculos u otras operaciones de resolución de problemas, especialmente por una computadora.", example: "We need to audit the algorithm for bias." },
        { item: "misuse", explanation: "Uso incorrecto o indebido de algo.", example: "We have a responsibility to prevent the misuse of our technology." },
        { item: "governance", explanation: "El marco de reglas y procesos para controlar una organización o sistema.", example: "AI governance is essential for responsible development." },
        { item: "mitigation", explanation: "La acción de reducir la severidad o seriedad de algo.", example: "We need a bias mitigation strategy." },
        { item: "model", explanation: "(Recycled) An AI system trained on data.", example: "We are accountable for the decisions made by our model."},
        { item: "dataset", explanation: "(Recycled) A collection of data for training.", example: "Bias in the training dataset can lead to unfair outcomes."},
        { item: "Could you repeat that obligation?", explanation: "Pide que repitan un punto sobre una responsabilidad o deber.", example: "Could you repeat that obligation? Who exactly 'must be' accountable?" },
        { item: "Could you spell 'governance'?", explanation: "Pide que deletreen un término clave en la ética de la IA.", example: "Could you spell 'governance' for me?" },
        { item: "What is the difference between 'accountability' and 'responsibility'?", explanation: "Pide una aclaración de matices entre dos conceptos éticos importantes.", example: "What is the difference between 'accountability' and 'responsibility' in this context?" }
    ],
    scenario: "Debatir en un panel sobre las medidas que las empresas tecnológicas deberían tomar para garantizar el uso responsable de la IA.",
    speaking: "First, companies must be transparent about how their AI models work. Second, they have to implement robust testing to check for fairness and bias. Finally, they should be held accountable for the decisions made by their systems.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "guard against", explanation: "Tomar precauciones para protegerse de algo.", example: "We must guard against the potential for misuse." },
        { item: "put in place", explanation: "Establecer o implementar (un sistema, una política).", example: "We need to put in place stricter controls." },
        { item: "turn into", explanation: "Convertirse o transformarse en algo.", example: "A useful tool could turn into a weapon if misused." }
    ],
    compoundWords: [
        { item: "ethical design", explanation: "Diseñar tecnología teniendo en cuenta los principios éticos y el impacto humano.", example: "Ethical design should be part of the development process from day one." },
        { item: "model governance", explanation: "El marco de políticas y procedimientos para gestionar los modelos de IA de forma responsable.", example: "Our company has a strong model governance framework." }
    ],
    didYouKnow: "The 'Trolley Problem' is a famous ethical thought experiment often used in discussions about AI for self-driving cars. If a car must choose between hitting one person or swerving to hit another, what should it do? How do you program morality into a machine? There is no easy answer.",
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "Michelle, AI Ethicist from Boston",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m19_l02_accent_us.mp3",
        transcript: "We have to ensure fairness in our algorithms. Companies must be held accountable for the societal impact of their AI models."
      },
      {
        accent: "British English (UK)",
        speakerBio: "Alistair, Policy Advisor from Cambridge",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m19_l02_accent_uk.mp3",
        transcript: "Developers should consider the potential for misuse from the very beginning. We ought to have a clear governance model in place for all AI projects."
      },
      {
        accent: "German English (DE)",
        speakerBio: "Stefan, Researcher from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m19_l02_accent_de.mp3",
        transcript: "We must guard against bias in the training data. A strategy for bias mitigation has to be part of the ethical design."
      }
    ],
    readingActivity: {
        title: "Reading: An AI Ethics Charter",
        text: "**Article 1: Accountability**\nCompanies that develop and deploy AI systems **must be** accountable for the outcomes of those systems. A clear governance framework **should be** put in place to manage this responsibility.\n\n**Article 2: Fairness**\nAll AI systems **have to be** designed and tested to ensure fairness and prevent algorithmic bias. We **must guard against** discriminatory outcomes.\n\n**Article 3: Transparency**\nDevelopers **should consider** the importance of transparency. The decision-making process of an AI system **ought to be** explainable, especially in critical applications.",
        comprehensionQuestions: [
            { question: "According to Article 1, who must be accountable for AI systems?", answer: "The companies that develop and deploy them." },
            { question: "According to Article 2, what must all AI systems be designed and tested for?", answer: "To ensure fairness and prevent algorithmic bias." }
        ]
    }
};