import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Formal Technical Writing",
    grammar: {
        title: "Nominalization & Inversion",
        explanation: "Nominalization (turning verbs into nouns) and inversion (changing word order) are key features of formal technical writing. They create a more objective and impactful tone.\n\n- **Nominalization**: 'We implemented...' -> 'The **implementation** is complete.'\n- **Inversion for Emphasis**: Used with negative adverbs. 'We have never seen such a critical failure.' -> '**Never have we seen** such a critical failure.'",
        rules: [
            { from: "implement (verb)", to: "implementation (noun)" },
            { from: "analyze (verb)", to: "analysis (noun)" },
            { from: "configure (verb)", to: "configuration (noun)" },
        ],
        examples: [
            "The **analysis** of the data revealed a bottleneck.",
            "**Configuration** of the server is required before deployment.",
            "**Never have we** faced a security threat of this magnitude.",
            "**Not only does this** improve performance, **but it also** enhances security."
        ],
        commonMistakes: [
            {
                incorrect: "Our analyze of the data revealed a bottleneck.",
                correct: "Our analysis of the data revealed a bottleneck.",
                explanation: "When turning a verb into a noun (nominalization), ensure you use the correct noun form. The noun form of 'analyze' is 'analysis'."
            },
            {
                incorrect: "Never we have faced such a threat.",
                correct: "Never have we faced such a threat.",
                explanation: "When you start a sentence with a negative adverb like 'Never', 'Rarely', or 'Not only', you must invert the subject and the auxiliary verb ('have we' instead of 'we have')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ of the server is required before deployment.",
            options: ["To configure", "Configuration", "Configuring"],
            answer: "Configuration"
        }
    },
    vocabulary: [
        { item: "documentation", explanation: "Material escrito que acompaña a un producto de software.", example: "Clear documentation is essential for our users." },
        { item: "specification", explanation: "Un documento que define un conjunto de requisitos.", example: "The feature specification was approved by the product manager." },
        { item: "requirement", explanation: "Una condición o capacidad que un sistema debe cumplir.", example: "One of the key requirements is low latency." },
        { item: "maintenance", explanation: "El proceso de mantener el software actualizado y funcionando correctamente.", example: "The maintenance of this system is costly." },
        { item: "Could you repeat that?", explanation: "Pide que repitan una frase formal que no entendiste.", example: "Sorry, I didn't follow that sentence. Could you repeat that?" },
        { item: "Could you spell that?", explanation: "Pide que deletreen un sustantivo formal o técnico.", example: "A: 'We need to check the 'specification'.' B: 'Could you spell 'specification'?'" },
        { item: "What does 'nominalization' mean?", explanation: "Pide la definición de un concepto gramatical o de escritura.", example: "This concept is new to me. What does 'nominalization' mean?" }
    ],
    scenario: "Estás escribiendo un informe post-mortem sobre un incidente. Reescribe frases de un tono informal a un tono formal usando la nominalización. Por ejemplo: 'The server went down because we configured it wrong' -> 'The server outage was caused by an incorrect configuration.'",
    speaking: "Describe a recent task you completed. First, use simple, active verbs. Then, describe it again using nominalization to sound more formal.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    didYouKnow: "Technical writing evolved from military and engineering documentation in the 1940s. The first computer manuals were written as punch card instructions. Technical writing evolved from military and engineering documentation in the 1940s. The first computer manuals were written as punch card instructions. Technical writing evolved from military and engineering documentation in the 1940s. The first computer manuals were written as punch card instructions. post-mortem",
        { item: "technical report", explanation: "A formal document that describes the process, progress, or results of a technical investigation.", example: "He is writing a technical report on the performance tests." }
    ],
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Sharon, Technical Writer from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m11_l02_accent_us.mp3",
        transcript: "The analysis of the incident is complete. The root cause was an incorrect server configuration. The implementation of a fix is now in progress."
      },
      {
        accent: "British English (London)",
        speakerBio: "Arthur, Engineering Manager from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m11_l02_accent_uk.mp3",
        transcript: "I've read the technical report. The improvement in performance after the change is significant. The maintenance of this system remains a priority."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Hans, Architect from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m11_l02_accent_de.mp3",
        transcript: "The specification is the basis for the implementation. The configuration must be done according to the documentation. This analysis is for the technical report."
      }
    ],
    readingActivity: {
        title: "Reading: Technical Report Excerpt",
        text: "## Post-Mortem Analysis: July 15th Outage\n\nThis report provides an **analysis** of the system outage that occurred on July 15th. The **investigation** revealed that the root cause was an incorrect server **configuration**.\n\n**Not only did this** misconfiguration cause the initial failure, **but it also** prevented the failover system from activating. **Never before have we** seen a failure of this specific type. The **recommendation** from the engineering team is a complete overhaul of the configuration deployment process. The **implementation** of a new validation script is essential.",
        comprehensionQuestions: [
            { question: "What was the root cause of the outage?", answer: "An incorrect server configuration." },
            { question: "What is the engineering team's main recommendation?", answer: "A complete overhaul of the configuration deployment process, including the implementation of a new validation script." }
        ]
    }
};