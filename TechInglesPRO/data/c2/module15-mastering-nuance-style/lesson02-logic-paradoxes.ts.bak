import { Lesson } from '../../../types';

export const lesson02: Lesson = {
    title: "Logic, Paradoxes, and Advanced Problem-Solving",
    grammar: {
        title: "Language of Logic and Contradiction",
        explanation: "Discussing logical problems and paradoxes requires precise language to describe cause, effect, and contradiction.\n\n- **Causality**: Use phrases like 'leads to', 'results in', 'is caused by'.\n- **Contradiction**: 'This creates a contradiction where...', 'The paradox is that...'\n- **Hypothetical Reasoning**: 'If X were true, then Y would have to be true, which contradicts our initial premise.'",
        examples: [
            "A race condition **is caused by** multiple threads accessing shared data simultaneously.",
            "The **paradox** is that by trying to optimize the code, we actually made it slower.",
            "This leads to a **self-contradictory** state in the application."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "A statement that seems contradictory but might be true is a ___.",
            options: ["premise", "causality", "paradox"],
            answer: "paradox"
        }
    },
    vocabulary: [
        { item: "paradox", explanation: "(Recycled) Una situación o declaración que parece contradictoria pero que en realidad expresa una posible verdad.", example: "The 'Liar Paradox' is a famous logic puzzle: 'This statement is false.'" },
        { item: "causality", explanation: "(Recycled) La relación entre una causa y su efecto.", example: "In debugging, it's crucial to establish a clear chain of causality." },
        { item: "premise", explanation: "Una declaración o idea en la que se basa un argumento.", example: "Your conclusion is wrong because your initial premise was flawed." },
        { item: "self-contradictory", explanation: "Que contiene elementos que se contradicen entre sí.", example: "A requirement that the system be both stateless and remember user preferences is self-contradictory." },
        { item: "Could you repeat the paradox?", explanation: "Pide que repitan la descripción de un problema lógico o paradoja.", example: "I'm a bit confused. Could you repeat the paradox you just described?" },
        { item: "Could you spell 'causality'?", explanation: "Pide que deletreen un término abstracto de lógica.", example: "Could you spell 'causality' for me, please?" },
        { item: "What does 'premise' mean in this context?", explanation: "Pide una aclaración de un término lógico fundamental.", example: "You said my 'premise' was flawed. What does 'premise' mean in this context?" }
    ],
    scenario: "Un compañero de equipo no entiende qué es una 'race condition'. Explícalo como una especie de paradoja, donde el orden de los eventos que parece correcto lleva a un resultado incorrecto e impredecible.",
    speaking: "A race condition is a paradox in concurrent programming. The premise is that two operations will run sequentially, but because they run at the same time, the causality is broken, leading to an unpredictable outcome.",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "run into", explanation: "(Recycled) To encounter a problem.", example: "We ran into a paradoxical bug during testing." },
        { item: "think through", explanation: "Considerar cuidadosamente.", example: "We need to think through all the possible states to avoid a paradox." }
    ],
    compoundWords: [
        { item: "race condition", explanation: "(Recycled) Un comportamiento indeseable que ocurre cuando un dispositivo o sistema intenta realizar dos o más operaciones al mismo tiempo.", example: "Race conditions are notoriously difficult to debug." },
        { item: "edge case", explanation: "(Recycled) A problem that occurs at an extreme parameter.", example: "The bug is an edge case that only happens when two requests arrive at the exact same microsecond." }
    ],
    didYouKnow: "A 'race condition' is a real-world programming paradox. The code looks perfectly logical line by line, but because two or more threads are 'racing' to access the same resource (like a variable), the final outcome depends on the unpredictable order in which they run, leading to bugs that are very hard to reproduce.",
    globalAccentLab: [
      {
        accent: "American English (US)",
        speakerBio: "Ken, Principal Engineer from Seattle",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m15_l02_accent_us.mp3",
        transcript: "The paradox here is that caching improves performance, but it also introduces the possibility of stale data. The causality is tricky."
      },
      {
        accent: "British English (UK)",
        speakerBio: "Fiona, Architect from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m15_l02_accent_uk.mp3",
        transcript: "Your initial premise is flawed. If that were true, it would lead to a self-contradictory state, which we know isn't happening."
      },
      {
        accent: "German English (DE)",
        speakerBio: "Gunnar, Senior Developer from Hamburg",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c2_m15_l02_accent_de.mp3",
        transcript: "This is a classic race condition. The problem is caused by two threads trying to write to the same memory. It is a paradox of timing."
      }
    ],
    readingActivity: {
        title: "Reading: The Bank Account Paradox",
        text: "Imagine a shared bank account with $100. You and your partner decide to withdraw $10 each at the exact same time from two different ATMs.\n\nYour ATM's logic: \n1. Check the balance ($100).\n2. If balance >= $10, dispense cash.\n3. Subtract $10 from balance.\n\nYour partner's ATM follows the same logic. The premise is that these steps happen in order. But what if they interleave? \n\n- Your ATM checks the balance ($100). It's fine.\n- **Before** it can subtract, your partner's ATM also checks the balance. It also sees $100. It's also fine.\n- Your ATM gives you $10 and sets the balance to $90.\n- Your partner's ATM gives them $10 and sets the balance to $90.\n\nThe final balance is $90. But you've withdrawn $20. The final balance should be $80. This is a **race condition**. The final state of the system is incorrect because the order of operations was not guaranteed. The paradox is that each step was logically correct in isolation, but the combined result is wrong.",
        comprehensionQuestions: [
            { question: "What is the initial premise of the ATM logic?", answer: "That the steps (check, dispense, subtract) happen sequentially without interruption." },
            { question: "What causes the final balance to be incorrect in the example?", answer: "Both ATMs check the balance *before* either one has subtracted their withdrawal, leading to an incorrect final calculation." }
        ]
    }
};