import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "DevOps & Cloud",
    grammar: {
        title: "Acronyms and Technical Jargon",
        explanation: "El inglés técnico está lleno de acrónimos (CI/CD, IaaS, PaaS) y jerga. La clave es entender su significado completo y usarlos en el contexto adecuado. No temas preguntar 'What does CI stand for?' la primera vez que lo oyes.",
        examples: ["Our **CI/CD pipeline** automates the deployment process.", "We use Kubernetes for **container orchestration**.", "This is a **serverless** function, so we don't manage the infrastructure."],
        commonMistakes: [
            {
                incorrect: "Our pipeline of CI/CD automates deployment.",
                correct: "Our CI/CD pipeline automates the deployment process.",
                explanation: "Compound nouns in English usually have a specific order. 'CI/CD pipeline' is the standard, correct term."
            },
            {
                incorrect: "This is a function serverless.",
                correct: "This is a serverless function.",
                explanation: "In English, adjectives (like 'serverless') almost always come before the noun they describe ('function')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "We use Kubernetes for container ___.",
            options: ["orchestrating", "orchestration", "orchestrated"],
            answer: "orchestration"
        }
    },
    vocabulary: [
        { item: "CI/CD (Continuous Integration/Continuous Delivery)", explanation: "(Recycled) La práctica de automatizar las fases de desarrollo e implementación de software.", example: "We have a fully automated CI/CD pipeline." },
        { item: "pipeline", explanation: "(Recycled) En DevOps, una serie de pasos automatizados para entregar nuevo software.", example: "The build failed in the testing stage of the pipeline." },
        { item: "deployment", explanation: "(Recycled) El proceso de poner una nueva versión de software en un entorno (staging, producción).", example: "The deployment to production was successful." },
        { item: "container", explanation: "Una unidad de software ligera y ejecutable que incluye todo lo necesario para funcionar: código, librerías, etc. (e.g., Docker).", example: "We run our microservices in Docker containers." },
        { item: "orchestration", explanation: "La gestión y coordinación automatizada de sistemas informáticos complejos y servicios.", example: "Kubernetes is a container orchestration platform." },
        { item: "serverless", explanation: "Un modelo de computación en la nube donde el proveedor de la nube gestiona la infraestructura.", example: "We use serverless functions for background tasks." },
        { item: "endpoint", explanation: "(Recycled) A URL where an API can be accessed.", example: "The CI/CD pipeline deploys the new API endpoint."},
        { item: "latency", explanation: "(Recycled) The delay in data transfer.", example: "Using a CDN can reduce latency for global users."},
        { item: "Could you repeat that acronym?", explanation: "Pide que repitan un acrónimo que no entendiste bien en una conversación.", example: "A: 'We use IaaS.' B: 'Sorry, could you repeat that acronym?'" },
        { item: "Could you spell 'orchestration'?", explanation: "Pide que deletreen un término técnico complejo de DevOps.", example: "That's a new word for me. Could you spell 'orchestration'?" },
        { item: "What does 'CI/CD' stand for?", explanation: "Pide la definición completa de un acrónimo.", example: "Everyone talks about CI/CD. What does 'CI/CD' stand for?" }
    ],
    scenario: "Explicar la arquitectura cloud de tu aplicación a un nuevo miembro del equipo.",
    speaking: "We run our application on AWS. We use a CI/CD pipeline with Jenkins to automate deployments to a Kubernetes cluster.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "spin up", explanation: "Crear o iniciar rápidamente un nuevo recurso, como un servidor o un contenedor.", example: "I'll spin up a new server for testing." },
        { item: "tear down", explanation: "Destruir o eliminar un recurso que ya no se necesita.", example: "Don't forget to tear down the environment after the test." },
        { item: "roll back", explanation: "Revertir a una versión anterior tras un fallo.", example: "We had to roll back the last deployment." },
    ],
    compoundWords: [
        { item: "docker image", explanation: "Una plantilla de solo lectura con instrucciones para crear un contenedor Docker.", example: "We need to build a new Docker image with the latest changes." },
        { item: "cloud function", explanation: "Una pieza de código que se ejecuta en la nube sin necesidad de gestionar un servidor (serverless).", example: "We use a cloud function to process the images." }
    ],
    didYouKnow: "A 'container' is like a standardized shipping container for code. Just as a shipping container can be moved from a truck to a ship to a train without changing what's inside, a Docker container can be moved from a developer's laptop to a test server to the cloud, and it will run exactly the same way everywhere.",
    globalAccentLab: [
      {
        accent: "American English (California)",
        speakerBio: "Alex, DevOps Engineer from San Francisco",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c1_m14_l01_accent_us.mp3",
        transcript: "Our whole CI/CD pipeline is serverless. We just spin up containers for the build, run the tests, and then tear them down."
      },
      {
        accent: "British English (London)",
        speakerBio: "Ben, Cloud Architect from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c1_m14_l01_accent_uk.mp3",
        transcript: "Right, the deployment failed, so we had to roll it back. I think the issue is with the new Docker image in the container orchestration."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Petra, SRE from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/c1_m14_l01_accent_de.mp3",
        transcript: "The pipeline for Continuous Delivery is broken. I will spin up a new environment to test the deployment process."
      }
    ],
    readingActivity: {
        title: "Reading: A DevOps Workflow",
        text: "Our CI/CD pipeline is the backbone of our development process. When a developer pushes code, a new process is automatically started. First, the code is built into a **container**. Then, this container is tested in an isolated environment. If the tests pass, the new container is pushed to our **orchestration** platform and the **deployment** begins. We use a 'blue-green' deployment strategy to avoid downtime. If any part of this process fails, the system will automatically **roll back** to the previous version.",
        comprehensionQuestions: [
            { question: "What is the code built into?", answer: "A container." },
            { question: "What happens if any part of the process fails?", answer: "The system will automatically roll back to the previous version." }
        ]
    }
};