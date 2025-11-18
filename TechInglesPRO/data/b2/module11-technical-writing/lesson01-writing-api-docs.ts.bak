import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Writing API Docs",
    grammar: {
        title: "Imperative Tone",
        explanation: "En la documentación técnica, es común usar el imperativo para dar instrucciones claras y directas. Es como dar una orden, pero se entiende como una instrucción estándar.",
        examples: ["**Send** a GET request to the `/users` endpoint.", "**Include** the API key in the header.", "**Do not** send more than 60 requests per minute."],
        commonMistakes: [
            {
                incorrect: "You should send a GET request...",
                correct: "Send a GET request...",
                explanation: "For direct technical instructions, the imperative is clearer and more standard than using modal verbs like 'should'."
            },
            {
                incorrect: "Including the API key in the header.",
                correct: "Include the API key in the header.",
                explanation: "Instructions should be commands (imperatives), not statements using the gerund (-ing form)."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ the API key in the header.",
            options: ["To include", "You include", "Include"],
            answer: "Include"
        }
    },
    vocabulary: [
        { item: "endpoint", explanation: "Una URL específica donde una API puede ser accedida.", example: "The `/users/{id}` endpoint returns a single user." },
        { item: "response", explanation: "Los datos que devuelve la API después de una solicitud.", example: "The API response will be in JSON format." },
        { item: "header", explanation: "Parte de una solicitud o respuesta HTTP que contiene metadatos.", example: "You must include the 'Authorization' header." },
        { item: "payload", explanation: "El cuerpo de datos de una solicitud, usualmente en POST o PUT.", example: "The payload should contain the user's name and email." },
        { item: "rate limiting", explanation: "Restringir el número de solicitudes que un usuario puede hacer en un período de tiempo.", example: "Our API has rate limiting to prevent abuse." },
        { item: "status code", explanation: "Un código numérico que indica el resultado de una solicitud HTTP (e.g., 200, 404, 500).", example: "A 200 status code means the request was successful." },
        { item: "method", explanation: "(Recycled) A function associated with an object or class. In APIs, refers to HTTP methods like GET, POST, etc.", example: "The documentation for the GET method is on this page."},
        { item: "parameter", explanation: "(Recycled) A variable passed to a function. In APIs, refers to URL or query parameters.", example: "Describe each URL parameter clearly in the documentation."},
        { item: "Could you repeat that?", explanation: "Pide que repitan una parte de la documentación que no entendiste.", example: "Sorry, could you repeat the part about the 'Authorization' header?" },
        { item: "Could you spell that?", explanation: "Pide que deletreen un nombre de 'endpoint' o 'header'.", example: "A: 'The header is X-Request-ID.' B: 'Could you spell that?'" },
        { item: "What does 'payload' mean?", explanation: "Pide la definición de un término de API.", example: "In the POST example, what does 'payload' mean?" }
    ],
    scenario: "Redactar la documentación para un nuevo endpoint de una API REST.",
    speaking: "To create a new user, send a POST request to the /users endpoint. The payload must include the username and password.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "fill in", explanation: "Completar la información que falta.", example: "You need to fill in all the required fields." },
        { item: "refer to", explanation: "Consultar algo para obtener información.", example: "Please refer to the documentation for more details." },
        { item: "lay out", explanation: "Explicar o presentar algo de forma clara y organizada.", example: "The documentation should lay out all the possible parameters." },
    ],
    compoundWords: [
        { item: "request body", explanation: "Sinónimo de 'payload', los datos enviados en una solicitud.", example: "The request body must be a valid JSON object." },
        { item: "data schema", explanation: "La estructura que deben tener los datos.", example: "The data schema defines all the properties and their types." }
    ],
    didYouKnow: "When writing for a global audience, be mindful of regional differences. For example, in American English, 'to table a discussion' means to postpone it, but in British English, it means to discuss it now! Sticking to clear, universal terms and noting spelling differences (e.g., color/colour, organize/organise) makes your documentation much more effective.",
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Chad, Developer Advocate from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m11_l01_accent_us.mp3",
        transcript: "To use this endpoint, send a POST request with the user details in the payload. Make sure you include your API key in the header."
      },
      {
        accent: "British English (London)",
        speakerBio: "Penelope, Technical Writer from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m11_l01_accent_uk.mp3",
        transcript: "Right, for this endpoint, do not send more than 50 requests per second. The response will be a JSON object with a 200 status code on success."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Gisela, API Developer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m11_l01_accent_de.mp3",
        transcript: "You must refer to the data schema for the correct payload structure. Send the request to this endpoint and include the token in the header."
      }
    ],
    readingActivity: {
        title: "Reading: API Documentation",
        text: "**Endpoint**: `GET /api/users/{id}`\n\nThis endpoint retrieves a single user by their ID.\n\n**Instructions:**\n1.  **Send** a GET request to the endpoint, replacing `{id}` with the user's ID.\n2.  **Include** your API key in the 'Authorization' header.\n3.  **Do not** make more than 100 requests per minute to avoid rate limiting.\n\n**Success Response:**\n- **Status Code**: 200 OK\n- **Payload**: A JSON object containing the user's details.",
        comprehensionQuestions: [
            { question: "What should you include in the 'Authorization' header?", answer: "Your API key." },
            { question: "What is the maximum number of requests you can make per minute?", answer: "100." }
        ]
    }
};