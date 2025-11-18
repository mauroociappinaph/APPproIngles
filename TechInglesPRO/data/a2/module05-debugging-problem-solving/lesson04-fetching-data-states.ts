import { Lesson } from '../../../types';

export const lesson06: Lesson = {
    title: "Fetching Data & UI States",
    grammar: {
        title: "Present Continuous for Processes",
        explanation: "Usamos el 'Present Continuous' para describir un proceso que está ocurriendo ahora, como esperar datos de una API.\n\nEstructura: **Subject + is/are + [verb]-ing**.",
        examples: [
            "The component **is fetching** data.",
            "The page **is loading**.",
            "Why **is** it **taking** so long?"
        ]
    },
    vocabulary: [
        { item: "fetch", explanation: "Obtener datos de una fuente, como una API.", example: "We need to fetch the user data when the component mounts." },
        { item: "API", explanation: "(Recycled) Interfaz de Programación de Aplicaciones; cómo se comunican los programas.", example: "The frontend calls the user API." },
        { item: "endpoint", explanation: "(Recycled) Una URL específica de una API.", example: "The endpoint for user data is '/api/users'." },
        { item: "request", explanation: "Una petición de datos a un servidor.", example: "The browser is making a request to the server." },
        { item: "response", explanation: "(Recycled) La respuesta del servidor a una petición.", example: "We received a '404 Not Found' response." },
        { item: "loading state", explanation: "El estado de la UI mientras espera que los datos lleguen.", example: "We show a spinner during the loading state." },
        { item: "error state", explanation: "El estado de la UI cuando la petición de datos falla.", example: "If the API fails, we show an error state to the user." },
        { item: "success state", explanation: "El estado de la UI cuando los datos se han recibido correctamente.", example: "In the success state, we display the user's name." }
    ],
    scenario: "Un compañero te pregunta por qué una parte de la página muestra un spinner (icono de carga). Explica el proceso.",
    speaking: "The component is fetching data from the user API. Right now, it's in a loading state. If the request fails, it will show an error message. If it succeeds, it will display the data.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "show up", explanation: "Aparecer o hacerse visible.", example: "The data isn't showing up on the page." },
        { item: "fall back to", explanation: "Usar una opción de respaldo si la principal falla.", example: "If the image fails to load, we fall back to a default avatar." }
    ],
    didYouKnow: "The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. The field of computer science progressed rapidly after World War II. The transistor (1947) and integrated circuit (1958) revolutionized computing and led to the modern tech industry. user interface (UI)",
        { item: "API request", explanation: "Una petición a una API.", example: "The component makes an API request on load." }
    ]
};