import { Lesson } from '../../../../types';

export const lesson12: Lesson = {
    title: "DevOps: Cloud & Serverless",
    grammar: {
        title: "Explaining Processes & Cause-Effect",
        explanation: "Para describir procesos de DevOps, usa un lenguaje de secuencia y causa-efecto. La voz pasiva es útil para describir pasos automatizados, y los conectores ayudan a clarificar la lógica.\n\n- **Sequence**: 'First, ... Then, ... Finally, ...'\n- **Cause-Effect**: 'If the deployment fails, the system automatically triggers a rollback.'\n- **Passive for Processes**: 'The new version is deployed to the edge network.'",
        examples: [
            "**First**, the code is pushed to the repository. **Then**, the CI/CD pipeline is triggered.",
            "If a server **goes down**, the load balancer **redirects** traffic to a healthy one.",
            "The infrastructure **is managed** as code, which prevents configuration drift."
        ],
        commonMistakes: [
            {
                incorrect: "If a server will go down, the load balancer redirects traffic.",
                correct: "If a server goes down, the load balancer redirects traffic.",
                explanation: "This is a zero conditional, used for facts or things that are always true. Use the Present Simple in both the 'if' clause and the main clause."
            },
            {
                incorrect: "The infrastructure manages as code.",
                correct: "The infrastructure is managed as code.",
                explanation: "To describe a process where the actor is not the focus, use the passive voice. 'Is managed' is the correct passive form."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "If a server ___, the load balancer redirects traffic to a healthy one.",
            options: ["will go down", "goes down", "went down"],
            answer: "goes down"
        }
    },
    vocabulary: [
        { item: "cloud", explanation: "Una red de servidores remotos alojados en Internet para almacenar, gestionar y procesar datos.", example: "We are migrating our services to the cloud." },
        { item: "serverless", explanation: "Un modelo de computación en la nube donde el proveedor de la nube gestiona la infraestructura y el desarrollador solo se enfoca en el código.", example: "Using serverless functions reduces our operational costs." },
        { item: "edge", explanation: "Computación que se realiza en o cerca de la fuente de los datos, en lugar de depender de la nube en uno de los miles de centros de datos.", example: "We use an edge network to reduce latency for our users." },
        { item: "deployment", explanation: "(Recycled) El proceso de poner una nueva versión de software en un entorno.", example: "The deployment to the cloud was successful." },
        { item: "migration", explanation: "El proceso de mover datos, aplicaciones o elementos de negocio de un entorno informático a otro.", example: "The database migration is scheduled for this weekend." },
        { item: "incident", explanation: "Un evento no planificado que interrumpe o reduce la calidad de un servicio.", example: "We have a critical incident; the main API is down." },
        { item: "downtime", explanation: "El período de tiempo en que un sistema no está disponible.", example: "The migration will require about 30 minutes of downtime." },
        { item: "bot", explanation: "A software application that runs automated tasks (scripts) over the Internet.", example: "We have a Slack bot that notifies us of new deployments." },
    ],
    scenario: "Estás en una reunión de equipo global gestionando la migración de un servicio a la nube. Explica el plan y qué sucederá en caso de un incidente.",
    speaking: "Role-play: You are the on-call engineer. An alert has just come in. Explain the incident to your team lead. 'We have a P1 incident. The main database is not responding. I'm investigating the cause now, but we are experiencing downtime.'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "go down", explanation: "Dejar de funcionar (para un servicio o servidor).", example: "The server went down during the migration." },
        { item: "roll back", explanation: "(Recycled) Revertir a una versión anterior.", example: "If the deployment fails, we will roll back immediately." }
    ],
    compoundWords: [
        { item: "cloud migration", explanation: "El proceso de mover una aplicación o datos a la nube.", example: "The cloud migration project will take six months." },
        { item: "incident response", explanation: "El enfoque de una organización para gestionar las secuelas de un incidente de seguridad o de servicio.", example: "We have a clear incident response plan." }
    ],
    didYouKnow: "The term 'serverless' can be a bit misleading. There are still servers, but you don't have to manage them. The cloud provider handles all the infrastructure, scaling, and maintenance for you.",
    readingActivity: {
        title: "Reading: A Migration Plan",
        text: "**Cloud Migration Plan: User Service**\n\n1.  **Preparation**: First, a final backup of the on-premise database is made.\n2.  **Downtime Starts**: The service will be taken offline. We expect 30 minutes of downtime.\n3.  **Migration**: Then, the data is migrated to the cloud database.\n4.  **Deployment**: The new version of the service, configured for the cloud, is deployed.\n5.  **Testing**: Finally, the team runs a health check. If any critical incident occurs, we will roll back to the on-premise system.",
        comprehensionQuestions: [
            { question: "What is the first step of the migration?", answer: "To make a final backup of the database." },
            { question: "What happens if a critical incident occurs during the process?", answer: "The team will roll back to the on-premise system." }
        ]
    },
    listeningActivity: {
        title: "Listening: An Incident Response Call",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m10_l12_listening.mp3",
        transcript: "Okay team, we have an incident. The monitoring system shows that the main server went down two minutes ago. This is causing downtime for all users. I'm starting the incident response protocol now. Maria, can you check the deployment logs? Tom, let's prepare the rollback.",
        comprehensionQuestions: [
            { question: "What is the incident?", answer: "The main server went down." },
            { question: "What is the speaker's first action?", answer: "He is starting the incident response protocol." }
        ]
    },
    functionalChunks: {
        title: "Functional Chunks: Managing Migrations & Incidents",
        chunks: [
            { chunk: "The first step of the migration is...", usage: "To start explaining a plan." },
            { chunk: "We need to be prepared for potential downtime.", usage: "To warn about service interruption." },
            { chunk: "If [X] happens, our contingency plan is to...", usage: "To explain the backup plan for a problem." },
            { chunk: "We've detected a P[number] incident.", usage: "To formally report a new incident." },
            { chunk: "The root cause appears to be...", usage: "To state the initial hypothesis about a problem's cause." }
        ]
    }
};