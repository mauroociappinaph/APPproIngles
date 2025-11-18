import { Lesson } from "../../../types"

export const lesson01: Lesson = {
  title: "Daily Routine in Tech",
  grammar: {
    title:
      "Advanced Adverbs & Comparisons: Expressing Precision in Technical Work",
    explanation:
      "**Master all adverb types for professional technical communication.**\n\n" +
      "**Complete Adverb System:**\n" +
      "• **Frequency**: always (100%), usually (80%), often (70%), sometimes (50%), occasionally (40%), rarely (20%), seldom (15%), never (0%)\n" +
      "• **Degree**: extremely, absolutely, completely, utterly, totally, highly, greatly, significantly\n" +
      "• **Manner**: professionally, efficiently, systematically, methodically, strategically, effectively\n" +
      "• **Time**: immediately, promptly, subsequently, eventually, subsequently, concurrently\n\n" +
      "**Advanced Comparison Techniques:**\n" +
      "• Comparative: more/less + adjective + than (more scalable than, less complex than)\n" +
      "• Superlative: the most/least + adjective (the most critical, the least efficient)\n" +
      "• Quantitative: 40% more efficient, twice as fast, significantly better\n\n" +
      "**Position Rules**: Before main verbs (-ly adverbs), after 'to be' (frequency), before comparatives",

    usage:
      "**Technical Applications**: Use adverbs to express process efficiency, comparison of technologies, and professional standards. 'This solution **significantly** improves performance.' 'Our deployment process is **40% more efficient** than before.'",

    examples: [
      // Frequency Adverbs
      "**Routines**: 'I **always** commit code before lunch.'",
      "**Processes**: 'We **usually** deploy on Tuesdays.'",
      "**Occasional**: 'I **sometimes** work remotely.'",
      "**Never**: 'We **never** skip code reviews.'",

      // Degree Adverbs
      "**Performance**: 'This optimization runs **significantly** faster.'",
      "**Quality**: 'The code is **completely** refactored.'",
      "**Importance**: 'This bug is **extremely** critical.'",
      "**Impact**: 'Cloud migration **highly** improves scalability.'",

      // Manner Adverbs
      "**Professional**: 'Handle tickets **professionally** and promptly.'",
      "**Efficient**: 'Manage tasks **systematically** to avoid bottlenecks.'",
      "**Effective**: 'Communicate **strategically** in cross-functional teams.'",
      "**Methodical**: 'Debug issues **systematically** for faster resolution.'",

      // Comparisons in IT Decisions
      "**Architecture**: 'Microservices are **more scalable** than monoliths.'",
      "**Performance**: 'Our new API is **40% faster** than the legacy system.'",
      "**Complexity**: 'This framework is **significantly easier** to maintain.'",
      "**Efficiency**: 'Agile teams are **far more productive** than waterfall teams.'",
    ],

    commonMistakes: [
      {
        incorrect: "I check always my email.",
        correct: "I always check my email.",
        explanation: "Frequency adverbs go before main verbs, after 'to be'."
},
      {
        incorrect: "This more faster than before.",
        correct: "This is faster than before.",
        explanation:
          "Use 'more' only with multi-syllable adjectives: fast→faster, scalable→more scalable."
},
      {
        incorrect: "The most quickest solution.",
        correct: "The quickest solution.",
        explanation:
          "Don't use 'most' with irregular comparatives (good→best, quick→quickest)."
},
      {
        incorrect: "I work more efficient than my colleague.",
        correct: "I work more efficiently than my colleague.",
        explanation:
          "Use adverb form (-ly) when comparing actions: efficient→efficiently."
},
      {
        incorrect: "This tool extremely improves performance.",
        correct: "This tool improves performance extremely/significantly.",
        explanation:
          "Degree adverbs go before adjectives but after verbs (IMPROVES extremely)."
},
      {
        incorrect: "We deploy usually on Fridays.",
        correct: "We usually deploy on Fridays.",
        explanation:
          "Adverb position: subject + frequency adverb + verb (We usually deploy)."
},
    ],

    interactiveExercise: {
      type: "fill-in-the-blank",
      question:
        "Our new API runs ___ (40% faster) than the legacy system. We ___ (always) follow best practices in code reviews.",
      options: ["significantly more efficient", "usually implement"],
      answer: "significantly more efficient"
}
},
  vocabulary: [
    {
      item: "deploy",
      explanation:
        "Poner el software en producción para que los usuarios puedan usarlo.",
      example: "We deploy the new version every two weeks.",
      pronunciation: "/dɪˈplɔɪ/"
},
    {
      item: "code",
      explanation: "Escribir instrucciones para un programa de computadora.",
      example: "I need to code a new function.",
      pronunciation: "/koʊd/"
},
    {
      item: "review",
      explanation:
        "Examinar el código de otra persona para encontrar errores o sugerir mejoras.",
      example: "Please review my pull request.",
      pronunciation: "/rɪˈvjuː/"
},
    {
      item: "test",
      explanation: "Verificar que el software funciona correctamente.",
      example: "We must test the application before deploying.",
      pronunciation: "/tɛst/"
},
    {
      item: "fix",
      explanation: "Corregir un error o 'bug' en el código.",
      example: "I have to fix a bug in the login page.",
      pronunciation: "/fɪks/"
},
    {
      item: "always",
      explanation: "At all times; on all occasions (100%).",
      example: "I always test my code before pushing."
},
    {
      item: "usually",
      explanation: "In most cases; normally.",
      example: "I usually have lunch at 12:30."
},
    {
      item: "sometimes",
      explanation: "Occasionally, rather than all of the time.",
      example: "The build sometimes fails for no reason."
},
    {
      item: "never",
      explanation: "At no time in the past or future; on no occasion (0%).",
      example: "He never forgets to write documentation."
},
    {
      item: "commit",
      explanation: "Guardar cambios en el repositorio de código.",
      example: "I need to commit my changes before I leave.",
      pronunciation: "/kəˈmɪt/"
},
    {
      item: "push",
      explanation: "Subir tus 'commits' a un repositorio remoto (como GitHub).",
      example: "Don't forget to push your code at the end of the day.",
      pronunciation: "/pʊʃ/"
},
  ],
  scenario: "Describe your typical workday using adverbs of frequency.",
  speaking:
    "I usually start my day with the stand-up meeting. I always check my emails first. I sometimes do pair programming, but I never deploy code on a Monday.",
  speakingPracticeMode: "feedback",
  phrasalVerbs: [
    {
      item: "clean up",
      explanation:
        "Eliminar archivos innecesarios u organizar un sistema para que esté más ordenado.",
      example:
        "I have a script that cleans up the temporary files every night."
},
    {
      item: "log on",
      explanation: "Sinónimo de 'log in', conectarse a un sistema.",
      example: "I log on to Slack as soon as I start working."
},
    {
      item: "shut down",
      explanation: "Apagar una computadora o sistema.",
      example: "Don't forget to shut down your computer at the end of the day."
},
    {
      item: "look into",
      explanation: "Investigar un problema.",
      example: "I'll look into the bug reported this morning."
},
    {
      item: "get back to",
      explanation: "Responder a alguien más tarde.",
      example: "I don't have the answer now, but I'll get back to you."
},
  ],
  compoundWords: [
    {
      item: "codebase",
      explanation:
        "La colección completa de código fuente para un proyecto de software.",
      example: "Our codebase is very large and complex.",
      pronunciation: "/ˈkoʊdbeɪs/"
},
    {
      item: "bugfix",
      explanation: "Una corrección a un error de software.",
      example: "I'm working on a critical bugfix.",
      pronunciation: "/ˈbʌɡfɪks/"
},
  ],
    didYouKnow: "Many tech routines are automated using 'cron jobs' (on Linux/Mac) or 'Scheduled Tasks' (on Windows). These are scripts that run automatically at a specific time or on a recurring schedule, performing tasks like daily backups, sending report emails, or cleaning up temporary files."
};
