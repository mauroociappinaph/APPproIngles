import { Lesson } from '../../../types';

export const lesson04: Lesson = {
    title: "Legacy Systems & Deprecation",
    grammar: {
        title: "Future with 'will' and 'going to'",
        explanation: "Usa 'will' para decisiones o predicciones y 'going to' para planes establecidos, lo cual es útil al discutir el futuro de un sistema.\n\n- 'We **will deprecate** this endpoint in the next version.' (Predicción/Decisión)\n- 'We **are going to migrate** all users to the new system next quarter.' (Plan establecido)",
        examples: [
            "This function **will be** obsolete soon.",
            "The team **is going to** refactor the legacy code.",
            "Support for this version **will end** next year."
        ]
    },
    vocabulary: [
        { item: "legacy system", explanation: "Un sistema, lenguaje de programación o software antiguo que todavía está en uso.", example: "We spend a lot of time maintaining our legacy system." },
        { item: "deprecate", explanation: "Marcar una funcionalidad de software como obsoleta y que será eliminada en el futuro.", example: "The documentation says this method is deprecated." },
        { item: "obsolete", explanation: "Ya no se produce ni se usa; anticuado.", example: "Once the new system is live, the old one will be obsolete." },
        { item: "migrate", explanation: "Mover datos o software de un sistema a otro.", example: "We need to migrate our users from the old database to the new one." },
        { item: "Could you repeat that?", explanation: "Pide que repitan una fecha o plan de deprecación.", example: "A: 'We will deprecate V1 in Q3.' B: 'Sorry, could you repeat that?'" },
        { item: "Could you spell 'deprecate'?", explanation: "Pide que deletreen un término clave.", example: "I don't know that word. Could you spell 'deprecate'?" },
        { item: "What does 'legacy system' mean?", explanation: "Pide una aclaración del término 'legacy'.", example: "What does 'legacy system' mean?" }
    ],
    scenario: "Estás en una reunión de planificación. Explica a tu equipo el plan para reemplazar un antiguo servicio de autenticación.",
    speaking: "Our plan is to deprecate the old authentication service in Q3. We are going to build a new service and then migrate all client applications to use it. The old service will become obsolete by the end of the year.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
      { item: "phase out", explanation: "Retirar o eliminar algo gradualmente.", example: "We are going to phase out the old API over the next six months." },
      { item: "switch over", explanation: "Cambiar de un sistema a otro.", example: "When will we switch over to the new database?" },
    ],
    compoundWords: [
        { item: "end-of-life (EOL)", explanation: "La fecha después de la cual un producto ya no recibirá soporte.", example: "The operating system reached its end-of-life, so we must upgrade." }
    ],
    globalAccentLab: [
      {
        accent: "American English (New York)",
        speakerBio: "Maria, Tech Lead from New York",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l04_accent_us.mp3",
        transcript: "Okay team, we're going to deprecate this endpoint in Q4. We'll be phasing out the legacy system starting next month."
      },
      {
        accent: "British English (London)",
        speakerBio: "James, Architect from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l04_accent_uk.mp3",
        transcript: "Right, this library is now obsolete. We're going to migrate all the code to the new version. This one will be deprecated."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Klaus, Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l04_accent_de.mp3",
        transcript: "The plan is, we are going to deprecate the old API. It will be obsolete, so we must migrate everything."
      }
    ]
};