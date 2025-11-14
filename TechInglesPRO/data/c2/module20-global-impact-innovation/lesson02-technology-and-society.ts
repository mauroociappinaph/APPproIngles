import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Technology and Society",
    grammar: {
        title: "Discourse Markers",
        explanation: "Usa 'discourse markers' para estructurar tus argumentos y guiar al oyente. Conectan ideas de forma lógica y sofisticada.\n**Para añadir**: 'Furthermore', 'Moreover', 'In addition'.\n**Para contrastar**: 'However', 'Nevertheless', 'On the other hand'.\n**Para concluir**: 'Therefore', 'In conclusion', 'As a result'.",
        examples: ["Automation increases efficiency. **However**, it also raises concerns about job displacement.", "Our platform is open source; **furthermore**, it is built on open standards.", "**Therefore**, we must consider the societal impact of our work."],
        commonMistakes: [
            {
                incorrect: "Automation increases efficiency, however, it raises concerns.",
                correct: "Automation increases efficiency. However, it also raises concerns.",
                explanation: "'However' is a conjunctive adverb. It should start a new sentence, or be preceded by a semicolon (;), not just a comma."
            },
            {
                incorrect: "Our platform is open source. So, it is built on open standards.",
                correct: "Our platform is open source; furthermore, it is built on open standards.",
                explanation: "'So' implies a result. If you are adding a related point, 'Furthermore' or 'Moreover' are more appropriate and formal discourse markers."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Automation increases efficiency. ___, it also raises concerns about job displacement.",
            options: ["Therefore", "Furthermore", "However"],
            answer: "However"
        }
    },
    vocabulary: [
        { item: "sustainability", explanation: "La capacidad de mantenerse a un cierto nivel. A menudo se refiere al impacto ambiental.", example: "Sustainability is a core value for our company." },
        { item: "inclusion", explanation: "La práctica de proporcionar acceso igualitario a oportunidades y recursos.", example: "We are committed to promoting inclusion in the tech industry." },
        { item: "automation", explanation: "El uso de la tecnología para realizar tareas con reducida intervención humana.", example: "Automation is transforming many industries." },
        { item: "progress", explanation: "El avance hacia un destino o un estado mejor.", example: "Technological progress should benefit all of society." },
        { item: "digital literacy", explanation: "La capacidad de usar, entender y evaluar la tecnología digital.", example: "Promoting digital literacy is essential in the modern world." },
        { item: "ethical implications", explanation: "Las consecuencias morales de una acción o decisión.", example: "We must consider the ethical implications of AI." },
        { item: "Could you repeat your point about automation?", explanation: "Pide que repitan una parte de un argumento en un debate social.", example: "That's an interesting perspective. Could you repeat your point about automation and job displacement?" },
        { item: "Could you spell 'sustainability'?", explanation: "Pide que deletreen un término clave.", example: "Could you spell 'sustainability'?" },
        { item: "What do you mean by 'digital divide'?", explanation: "Pide una aclaración de un concepto sociotecnológico.", example: "I'm not familiar with that term. What do you mean by 'digital divide'?" }
    ],
    scenario: "Participar en un debate sobre el impacto social de la automatización y la inteligencia artificial.",
    speaking: "AI offers incredible potential for progress in fields like medicine. However, we must also address the challenges it presents, such as job automation. Therefore, it is crucial that we invest in education and reskilling programs.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "lead to", explanation: "Causar o tener como resultado.", example: "New technology can lead to significant social change." },
        { item: "bring about", explanation: "Hacer que algo suceda; causar un cambio.", example: "The internet brought about a revolution in communication." },
        { item: "factor in", explanation: "Incluir o considerar un hecho o factor.", example: "We need to factor in the environmental costs." },
    ],
    compoundWords: [
        { item: "social impact", explanation: "El efecto de una organización o acción en la comunidad.", example: "We measure not only financial return but also our social impact." },
        { item: "digital divide", explanation: "La brecha entre quienes tienen acceso a la tecnología moderna y quienes no.", example: "We need to work to close the digital divide." }
    ],
    didYouKnow: "The 'digital divide' doesn't just refer to access to the internet. It also refers to the gap in 'digital literacy'—the skills needed to use technology effectively. Simply providing internet access is not enough; education is also crucial to bridge the divide.",
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "Maria, Sociologist from New York",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m20_l02_accent_us.mp3",
        transcript: "Automation will certainly lead to progress. However, we must consider the social impact. Therefore, we need better programs for digital literacy."
      },
      {
        accent: "British English (UK)",
        speakerBio: "Jonathan, Journalist from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m20_l02_accent_uk.mp3",
        transcript: "The digital divide is a major issue. Furthermore, we aren't factoring in the ethical implications of this new technology. It could bring about huge changes."
      },
      {
        accent: "German English (DE)",
        speakerBio: "Heike, Policy Maker from Brussels",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m20_l02_accent_de.mp3",
        transcript: "Sustainability must be a priority. Moreover, we should focus on inclusion. Technological progress must benefit everyone."
      }
    ],
    readingActivity: {
        title: "Reading: The Two Sides of Automation",
        text: "The rapid advance of automation offers tremendous benefits for productivity and economic growth. Many routine tasks can be performed faster and more accurately by machines. **Furthermore**, this can free up human workers to focus on more creative and strategic tasks.\n\n**However**, we must also consider the significant social impact. The transition could lead to job displacement for many people. **Therefore**, it is not enough to simply develop new technology. **In addition**, we must invest in education and reskilling programs to ensure that everyone can benefit from this technological progress.",
        comprehensionQuestions: [
            { question: "What is the main positive point made about automation?", answer: "It increases productivity and can free up human workers for more creative tasks." },
            { question: "What discourse marker is used to introduce the main counter-argument or problem?", answer: "'However'." }
        ]
    }
};