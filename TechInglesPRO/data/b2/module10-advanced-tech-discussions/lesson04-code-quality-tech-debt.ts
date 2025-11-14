import { Lesson } from '../../../types';

export const lesson04: Lesson = {
    title: "Code Quality & Technical Debt",
    grammar: {
        title: "Using Metaphors and Analogies",
        explanation: "Los conceptos abstractos como la 'deuda técnica' se entienden mejor a través de analogías. Aprender a usar estas comparaciones hace que tus argumentos sean más claros y persuasivos.\n\n- **Debt Analogy**: 'Technical debt is like financial debt. If you don't pay it off, the 'interest' (slower development) grows over time.'",
        examples: [
            "Choosing a quick and dirty solution now is like **taking out a loan**. We get speed today, but we'll have to **pay it back with interest** (refactoring) later.",
            "Our high level of technical debt means that every new feature **is built on a shaky foundation**.",
            "This sprint, we need to focus on **paying down some of that debt**."
        ],
        commonMistakes: [
            {
                incorrect: "This is a technical debt.",
                correct: "This creates technical debt.",
                explanation: "'Technical debt' is an uncountable noun representing a concept. You don't use 'a' with it. You 'create', 'accumulate', or 'incur' technical debt."
            },
            {
                incorrect: "We need to pay the technical debt.",
                correct: "We need to pay down the technical debt.",
                explanation: "The common phrasal verb for reducing debt (both financial and technical) is 'pay down'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "This sprint, we need to focus on ___ some of that debt.",
            options: ["paying", "paying down", "paying for"],
            answer: "paying down"
        }
    },
    vocabulary: [
        { item: "technical debt", explanation: "El coste implícito de la reelaboración causada por elegir una solución fácil ahora en lugar de usar un mejor enfoque que llevaría más tiempo.", example: "We have accumulated a lot of technical debt over the years." },
        { item: "code smell", explanation: "Una característica en el código que indica un problema más profundo.", example: "A function with 500 lines of code is a serious code smell." },
        { item: "refactor", explanation: "Reestructurar el código existente sin cambiar su comportamiento externo, para mejorar la calidad.", example: "We need to refactor this component to reduce its complexity." },
        { item: "maintainability", explanation: "(Recycled) La facilidad con la que un sistema de software puede ser modificado.", example: "High technical debt leads to poor maintainability." },
        { 
            item: "trade-off", 
            explanation: "(Recycled) A compromise where one quality is sacrificed for another, like choosing between performance and code complexity.", 
            example: "The trade-off is between development speed and long-term architectural purity.",
            pronunciation: "/ˈtreɪdɒf/"
        },
        { item: "Could you repeat that analogy?", explanation: "Pide que repitan una analogía o metáfora que no entendiste.", example: "I liked your comparison to financial debt. Could you repeat that analogy?" },
        { item: "Could you spell that?", explanation: "Pide que deletreen un término de calidad de código.", example: "A: 'We need to 'refactor' this.' B: 'Could you spell that?'" },
        { item: "What is a 'code smell'?", explanation: "Pide la definición de una metáfora común en calidad de código.", example: "You said this function is a 'code smell'. What is a 'code smell'?" }
    ],
    scenario: "Tu Product Manager quiere añadir una nueva funcionalidad rápidamente, pero tu equipo tiene mucha deuda técnica. Explica al PM, usando la analogía de la deuda, por qué es necesario dedicar tiempo a refactorizar antes de añadir más funcionalidades.",
    speaking: "Explain to your Product Manager why building a new feature on top of existing technical debt is a bad idea. Use the analogy of building a new floor on a house with a weak foundation.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "pay down", explanation: "To reduce debt (technical or financial).", example: "We need to allocate time in the next sprint to pay down some of this technical debt." },
        { item: "put off", explanation: "To postpone or delay something.", example: "We can't keep putting off this refactor; the debt is getting worse." },
        { item: "clean up", explanation: "To improve the quality and organization of code.", example: "This sprint is dedicated to cleaning up the legacy code." }
    ],
    compoundWords: [
        { item: "quick fix", explanation: "A fast but often temporary solution that can lead to technical debt.", example: "Another quick fix will only make the problem worse in the long run." },
        { item: "long-term solution", explanation: "A well-thought-out solution that is sustainable and maintainable.", example: "We need to invest time in a proper long-term solution, not just a quick fix." }
    ],
    didYouKnow: "The concept of 'technical debt' was coined by Ward Cunningham, one of the authors of the Agile Manifesto. He compared it to financial debt: a little debt can help you move faster, but if you don't pay it back, the 'interest' (slower development, more bugs) will eventually cripple you.",
    readingActivity: {
        title: "Reading: Explaining Technical Debt",
        text: "Product Manager: 'Why can't we build this feature this week? It seems simple.'\n\nTech Lead: 'The problem is our technical debt. Choosing a quick fix in the past was like taking out a loan. It helped us deliver features faster then. But now, we have to pay interest. Every new feature is built on a shaky foundation, so development is slower and more bugs appear.'\n\nProduct Manager: 'So what do we do?'\n\nTech Lead: 'We need to allocate this sprint to pay down the debt. We have to refactor the old code. It's a long-term solution. If we don't clean up the code now, our development speed will get even slower.'",
        comprehensionQuestions: [
            { question: "What is 'interest' in the technical debt metaphor?", answer: "Slower development and more bugs." },
            { question: "What does the Tech Lead propose to do this sprint?", answer: "To pay down the technical debt by refactoring the old code." }
        ]
    }
};