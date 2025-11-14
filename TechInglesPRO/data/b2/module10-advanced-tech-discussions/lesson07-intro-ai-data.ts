import { Lesson } from '../../../types';

export const lesson07: Lesson = {
    title: "Introduction to Data & AI Concepts",
    grammar: {
        title: "Definitions with 'is' and 'refers to'",
        explanation: "Usa un lenguaje de definición simple y claro para explicar conceptos técnicos básicos. Las estructuras más comunes son 'X is Y' y 'X refers to Y'.",
        examples: [
            "A **dataset is** a collection of data.",
            "A **model refers to** a program that has been trained to find patterns in data.",
            "**Training is** the process of teaching a model using a dataset."
        ],
        commonMistakes: [
            {
                incorrect: "A dataset are a collection of data.",
                correct: "A dataset is a collection of data.",
                explanation: "'A dataset' is a singular noun, so it requires the singular verb 'is'."
            },
            {
                incorrect: "Training is when you teach a model.",
                correct: "Training is the process of teaching a model.",
                explanation: "While 'is when' is common in informal speech, for a clear technical definition, it's better to use 'is the process of' or 'refers to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "A model ___ a program that has been trained to find patterns in data.",
            options: ["is", "are", "refers to"],
            answer: "refers to"
        }
    },
    vocabulary: [
        { item: "AI (Artificial Intelligence)", explanation: "La simulación de la inteligencia humana en máquinas.", example: "Our company is investing heavily in AI." },
        { item: "model", explanation: "En IA, un programa o sistema entrenado para reconocer ciertos tipos de patrones o hacer predicciones.", example: "We are using a pre-trained language model." },
        { item: "dataset", explanation: "Una colección de datos (e.g., imágenes, texto, números) utilizada para entrenar un modelo de IA.", example: "The model was trained on a large dataset of cat photos." },
        { item: "training", explanation: "El proceso de 'enseñar' a un modelo de IA mostrándole un dataset para que pueda aprender a hacer predicciones.", example: "The training process for this model took three days." },
        { item: "algorithm", explanation: "(Recycled) Un conjunto de reglas o pasos para resolver un problema.", example: "Machine learning uses algorithms to find patterns in data." },
        { item: "Could you repeat that?", explanation: "Pide que repitan la definición de un término de IA.", example: "Could you repeat the definition of 'dataset'?" },
        { item: "Could you spell 'algorithm'?", explanation: "Pide que deletreen un término de IA.", example: "That's a difficult word. Could you spell 'algorithm'?" },
        { item: "What does 'AI' stand for?", explanation: "Pide el significado de un acrónimo.", example: "We're talking about AI, but what does 'AI' actually stand for?" }
    ],
    scenario: "Un colega del equipo de marketing te pregunta qué es 'IA'. Explícale el concepto en términos muy simples, usando la analogía de enseñar a un niño a reconocer animales.",
    speaking: "AI is like teaching a computer to think. For example, to teach it to recognize a cat, we show it a huge dataset with thousands of cat photos. The computer uses an algorithm to learn the patterns. The result is a 'model' that can predict if a new photo contains a cat.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "machine learning", explanation: "Un subcampo de la IA que da a las computadoras la capacidad de aprender sin ser explícitamente programadas.", example: "Machine learning is the technology behind recommendation engines." }
    ],
    didYouKnow: "The term 'training' a model is a powerful analogy. Just like a human, a model learns from examples. If you show it a biased dataset (e.g., only photos of doctors who are men), it will develop a biased 'worldview' and make biased predictions. This is a major ethical concern in AI.",
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Emily, AI Researcher from Palo Alto",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l07_accent_us.mp3",
        transcript: "So, training is the process we use to teach the model. We feed it a huge dataset, and the algorithm learns to recognize patterns."
      },
      {
        accent: "British English (London)",
        speakerBio: "Charles, Data Scientist from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l07_accent_uk.mp3",
        transcript: "Right, so a model is essentially a program that's been trained on a dataset. It uses that training to make predictions on new data."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Katrin, ML Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l07_accent_de.mp3",
        transcript: "Artificial Intelligence is a big field. Machine learning is a type of AI. For this, you need a model, an algorithm, and a dataset for the training."
      }
    ],
    readingActivity: {
        title: "Reading: How AI Learns",
        text: "Artificial Intelligence (AI) learns from examples. Imagine you want to teach an AI to identify photos of dogs. First, you need a **dataset**, which **is** a large collection of photos. Some photos have dogs, and some do not. This process **is called** **training**.\n\nDuring training, a learning **algorithm** analyzes the dataset. The algorithm's job is to find the patterns that define a 'dog' (e.g., fur, four legs, a tail). The result of this training **is** a **model**. This model **refers to** the program that can now look at a new photo and predict if it contains a dog.",
        comprehensionQuestions: [
            { question: "What is a 'dataset' in this context?", answer: "A large collection of photos, some with dogs and some without." },
            { question: "What is the final result of the training process?", answer: "A 'model', which is a program that can make predictions." }
        ]
    }
};