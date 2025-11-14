import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Code Structure",
    difficulty: 'Intermediate',
    grammar: {
        title: "Passive Voice",
        explanation: "The passive voice is used when the action is more important than the person or thing performing it. The structure is: [object] + to be + [past participle verb].",
        usage: "The passive voice is extremely common in technical documentation, architectural diagrams, and formal reports. It creates an objective, professional tone by focusing on the **process** or **action** (e.g., 'the data is fetched') rather than the **actor** (e.g., 'the component fetches the data').",
        examples: ["The data **is fetched** from the API.", "The component **was built** using React.", "A new token **will be generated** for each session."],
        commonMistakes: [
            {
                incorrect: "The data is fetch from the API.",
                correct: "The data is fetched from the API.",
                explanation: "In the passive voice, you must use the past participle of the verb (e.g., fetched, built, generated), not the base form."
            },
            {
                incorrect: "The component built using React.",
                correct: "The component was built using React.",
                explanation: "The passive voice always requires a form of the verb 'to be' (is, are, was, were, will be, etc.) before the past participle."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "A new token ___ for each session.",
            options: ["will generate", "is generated", "will be generated"],
            answer: "will be generated"
        }
    },
    vocabulary: [
        { item: "function", explanation: "A block of code designed to perform a particular task.", example: "This function calculates the total price." },
        { item: "class", explanation: "A template or blueprint for creating objects in object-oriented programming.", example: "The 'User' class has a 'name' and 'email' property." },
        { item: "blueprint", explanation: "A detailed plan or design. In programming, a 'class' is a blueprint for creating 'objects'.", example: "The class acts as a blueprint for user objects.", pronunciation: "/ˈbluːprɪnt/" },
        { item: "method", explanation: "A function that belongs to a class or object.", example: "We need to call the 'save' method on the user object." },
        { item: "parameter", explanation: "A variable in a function that receives a value when the function is called.", example: "The function takes two parameters: username and password." },
        { item: "module", explanation: "A file containing code that can be imported and reused.", example: "I created a new module for the utility functions." },
        { item: "variable", explanation: "A container for storing a data value.", example: "This variable stores the user's ID." },
        { item: "debounce", explanation: "A programming practice to limit the rate at which a function gets called.", example: "We use a debounce function on the search input to avoid too many API calls.", pronunciation: "/diːˈbaʊns/" },
    ],
    scenario: "Describing the architecture of a component to a teammate.",
    speaking: "In this component, the user data is fetched from an external API, and then it is displayed in the user interface.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "break down", explanation: "To divide something complex into smaller, more manageable parts.", example: "Let's break down this problem into smaller tasks." },
        { item: "call out", explanation: "To mention or draw attention to something specific.", example: "I want to call out this specific line of code." },
        { item: "pass in", explanation: "To provide data (arguments) to a function.", example: "We need to pass in the user ID to this function." },
    ],
    compoundWords: [
        { item: "backend logic", explanation: "The server-side code that handles database interactions and application logic.", example: "The backend logic is written in Python." },
        { item: "frontend component", explanation: "A reusable, self-contained piece of the user interface.", example: "I created a new frontend component for the button." }
    ],
    didYouKnow: "Many programming languages use 'Object-Oriented Programming' (OOP), where code is structured into 'classes' and 'objects'. A 'class' is like a blueprint (e.g., a plan for a house), and an 'object' is the actual thing built from that blueprint (e.g., a specific house).",
    collocations: [
        { collocation: "call a function", example: "You need to call this function to get the user data." },
        { collocation: "pass a parameter", example: "We pass the user ID as a parameter to the function." },
        { collocation: "write a method", example: "I need to write a new method inside the User class." },
        { collocation: "declare a variable", example: "You should declare the variable at the top of the function." },
    ],
    lexicalFamilies: [
        { form: 'function', type: 'noun', example: 'This function is very complex.' },
        { form: 'functional', type: 'adjective', example: 'We are adopting functional programming principles.' },
        { form: 'functionality', type: 'noun', example: 'The core functionality is working.' },
    ],
    readingActivity: {
      title: "Code Example: Refactoring for Readability",
      text: `// BEFORE: A large, hard-to-read function
function processUserData(user, orderData, countryCode) {
    if (!user || !orderData) {
        console.error("Invalid data");
        return null;
    }
    let total = 0;
    for (let i = 0; i < orderData.items.length; i++) {
        total += orderData.items[i].price * orderData.items[i].quantity;
    }
    let taxRate = 0;
    if (countryCode === 'US') {
        taxRate = 0.07;
    } else if (countryCode === 'EU') {
        taxRate = 0.20;
    }
    const taxedTotal = total * (1 + taxRate);
    const result = {
        userName: user.name,
        totalPrice: taxedTotal.toFixed(2),
        currency: countryCode === 'US' ? 'USD' : 'EUR'
    };
    console.log("Processed:", result);
    return result;
}

// AFTER: Broken down into smaller, commented functions

/**
 * Validates the input data for user and order.
 * @returns {boolean} - True if data is valid.
 */
function isDataValid(user, orderData) {
    return user && orderData && Array.isArray(orderData.items);
}

/**
 * Calculates the total price of items in an order.
 * @returns {number} - The total price before tax.
 */
function calculateSubtotal(items) {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Determines the tax rate based on a country code.
 * @returns {number} - The tax rate (e.g., 0.20 for 20%).
 */
function getTaxRate(countryCode) {
    const rates = {
        'US': 0.07,
        'EU': 0.20,
    };
    return rates[countryCode] || 0;
}

/**
 * Processes user and order data to generate a final summary.
 * This is the main function that orchestrates the others.
 */
function processUserData(user, orderData, countryCode) {
    if (!isDataValid(user, orderData)) {
        console.error("Invalid data provided to processUserData.");
        return null;
    }

    const subtotal = calculateSubtotal(orderData.items);
    const taxRate = getTaxRate(countryCode);
    const finalTotal = subtotal * (1 + taxRate);

    const result = {
        userName: user.name,
        totalPrice: finalTotal.toFixed(2),
        currency: countryCode === 'US' ? 'USD' : 'EUR'
    };

    console.log("Processed:", result);
    return result;
}`,
      comprehensionQuestions: [
        { question: "What is one benefit of breaking the large function into smaller ones?", answer: "It improves readability and makes the code easier to test and maintain." },
        { question: "What is the purpose of the `getTaxRate` function in the 'After' example?", answer: "Its purpose is to separate the logic for calculating tax, making that specific part of the code easier to find and modify." }
      ]
    },
    pronunciationClinic: {
      title: "Pronunciation Clinic: Word Stress",
      explanation: "Stressing the right syllable in longer words is key to being understood. Collocations are groups of words that often go together, like 'call a function'. Learning them makes your English sound more natural.",
      examples: [
        { term: "pa-ram-e-ter", phonetic: "/pəˈræmɪtər/", tip: "Stress the second syllable: 'pa-RAM-e-ter'." },
        { term: "func-tion", phonetic: "/ˈfʌŋkʃən/", tip: "Stress the first syllable: 'FUNC-tion'." },
        { term: "mod-ule", phonetic: "/ˈmɒdjuːl/", tip: "Stress the first syllable: 'MOD-ule'." }
      ]
    },
    globalAccentLab: [
      {
        accent: "British English (RP)",
        speakerBio: "Eleanor, Lead Architect from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l01_accent_uk.mp3",
        transcript: "Right, this function is a bit messy. It seems the parameters aren't being validated properly before they're passed into the main logic."
      },
      {
        accent: "Nigerian English (Lagos)",
        speakerBio: "David, Software Engineer from Lagos",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l01_accent_ng.mp3",
        transcript: "Yes, I agree. This whole module should be broken down. We can create a separate validation function, you see."
      },
      {
        accent: "American English (California)",
        speakerBio: "Kevin, Software Engineer from California",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l01_accent_us.mp3",
        transcript: "In this module, the data for the component is fetched inside this function. The user object is passed in as a parameter to the method."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Katja, Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l01_accent_de.mp3",
        transcript: "This class has too many methods. I think this function is doing too much. We should break it down into smaller functions."
      }
    ]
};