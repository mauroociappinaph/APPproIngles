import { Lesson } from '../../../types';

export const lesson08: Lesson = {
    title: "Advanced Code Concepts: Recursion",
    grammar: {
        title: "Explaining Processes with Analogies",
        explanation: "La recursión es un concepto que puede ser difícil de entender. Usar analogías es una de las mejores maneras de explicarlo. Una analogía común es la de las muñecas rusas (Matryoshka dolls).",
        examples: [
            "A recursive function is like **a set of Russian dolls**. Each doll has a smaller doll inside it, until you reach the smallest one.",
            "The function **calls itself** with a smaller version of the problem.",
            "If you don't have a **base case**, it's like an infinite set of dolls; the process never stops."
        ],
        commonMistakes: [
            {
                incorrect: "The function calls again and again.",
                correct: "The function calls itself.",
                explanation: "The correct way to express recursion is with the reflexive pronoun 'itself'. It means the function is the object of its own action."
            },
            {
                incorrect: "You need a case base.",
                correct: "You need a base case.",
                explanation: "The correct term is 'base case'. It's the condition that stops the recursion."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "The function ___ with a smaller version of the problem.",
            options: ["calls itself", "is calling", "calls again"],
            answer: "calls itself"
        }
    },
    vocabulary: [
        { item: "recursion", explanation: "Un método de programación en el que una función se llama a sí misma.", example: "We can solve this problem using recursion." },
        { item: "base case", explanation: "La condición en una función recursiva que detiene la recursión.", example: "Without a base case, you will have an infinite loop." },
        { item: "stack overflow", explanation: "Un error que ocurre cuando una función recursiva no tiene un 'base case' y se llama a sí misma demasiadas veces, llenando la memoria de la pila (stack).", example: "I got a stack overflow error because I forgot the base case." },
        { item: "function", explanation: "(Recycled) A block of code designed to perform a particular task.", example: "A recursive function is a function that calls itself." },
        { item: "abstraction", explanation: "(Recycled) Hiding complex details behind a simpler interface.", example: "Recursion can be a powerful form of abstraction." },
        { item: "Could you repeat the analogy?", explanation: "Pide que repitan una analogía compleja.", example: "Could you repeat the analogy about the Russian dolls?" },
        { item: "Could you spell 'recursion'?", explanation: "Pide que deletreen un concepto avanzado.", example: "Could you spell 'recursion' for me?" },
        { item: "What does 'base case' mean?", explanation: "Pide la definición de una parte crucial de la recursión.", example: "I understand recursion, but what does 'base case' mean?" }
    ],
    scenario: "Explica a un desarrollador junior qué es una función recursiva y por qué un 'base case' es esencial. Usa la analogía de las muñecas rusas o la de estar en una cola y preguntar 'cuántas personas hay delante de mí'.",
    speaking: "Imagine you're in a line of people. To find your position, you ask the person in front of you for their position. That person asks the person in front of them, and so on, until you reach the first person. That first person is the 'base case'. They know their position is 1. Then the answer is passed back down the line.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "call stack", explanation: "Una estructura de datos que almacena información sobre las subrutinas activas de un programa de computadora.", example: "A stack overflow error happens when the call stack gets too big." }
    ],
    didYouKnow: "The 'call stack' is the reason for a 'stack overflow' error. Each time a function is called, it's added to the top of the stack. When the function finishes, it's removed. In an infinite recursion, you keep adding functions to the stack until you run out of memory, causing the program to crash. American English (California) Tina, Senior Developer from San Francisco https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l08_accent_us.mp3 The function calls itself until it hits the base case. If you forget the base case, you'll get a stack overflow error.",
            { question: "What happens if there is no base case in a recursive function?", answer: "It will run forever and cause a stack overflow error." }
        ]
    }
};