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
    didYouKnow: "The software development lifecycle (SDLC) evolved from hardware manufacturing processes. NASA's Apollo program popularized structured development methodologies. The software development lifecycle (SDLC) evolved from hardware manufacturing processes. NASA's Apollo program popularized structured development methodologies. The software development lifecycle (SDLC) evolved from hardware manufacturing processes. NASA's Apollo program popularized structured development methodologies. end-of-life (EOL)",
};
