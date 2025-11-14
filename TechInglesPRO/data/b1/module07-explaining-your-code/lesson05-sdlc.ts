import { Lesson } from '../../../types';

export const lesson05: Lesson = {
    title: "The Software Development Lifecycle (SDLC)",
    grammar: {
        title: "Passive Voice for Processes",
        explanation: "La voz pasiva es muy común para describir procesos en los que el agente (quién hace la acción) no es tan importante como la acción misma. Esto es perfecto para describir flujos de trabajo automatizados como CI/CD.\n\nEstructura: **[Object] + is/are + [past participle]**",
        examples: [
            "First, the code **is committed** to the repository.",
            "Then, automated tests **are run**.",
            "Finally, the new version **is deployed** to production."
        ]
    },
    vocabulary: [
        { item: "SDLC (Software Development Lifecycle)", explanation: "El proceso de planificación, creación, prueba e implementación de un sistema de software.", example: "Our team follows an agile SDLC." },
        { item: "pipeline", explanation: "Una serie de procesos automatizados que permiten a los desarrolladores compilar, construir y desplegar su código.", example: "The deployment failed in the last stage of the pipeline." },
        { item: "CI (Continuous Integration)", explanation: "La práctica de fusionar automáticamente los cambios de código de múltiples desarrolladores en un repositorio compartido.", example: "CI helps us detect integration bugs early." },
        { item: "CD (Continuous Delivery/Deployment)", explanation: "La práctica de desplegar automáticamente el código en un entorno de producción o pre-producción.", example: "With CD, we can release new features multiple times a day." },
        { item: "deployment", explanation: "(Recycled) The process of releasing software to users.", example: "The deployment to production is fully automated." },
        { item: "Could you repeat the last step?", explanation: "Pide que repitan una parte de la descripción de un proceso.", example: "A: '...and then it's deployed.' B: 'Sorry, could you repeat the last step?'" },
        { item: "Could you spell that?", explanation: "Pide que deletreen un acrónimo o término del SDLC.", example: "Could you spell 'SDLC'?" },
        { item: "What does 'CI' stand for?", explanation: "Pide el significado de un acrónimo común en el SDLC.", example: "You mentioned 'CI/CD'. What does 'CI' stand for?" }
    ],
    scenario: "Describe el flujo de trabajo de tu equipo desde que se escribe el código hasta que llega a los usuarios, usando los términos de SDLC.",
    speaking: "In our team, when a developer pushes new code, our CI pipeline is triggered. Automated tests are run, and if they pass, the code is automatically deployed to the staging server.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
      { item: "kick off", explanation: "(Informal) Iniciar un proceso.", example: "Pushing code to the main branch will kick off the CI pipeline." },
      { item: "roll back", explanation: "(Recycled) Revertir a una versión anterior.", example: "If the deployment fails, the pipeline will automatically roll back the changes." },
    ],
    compoundWords: [
        { item: "build process", explanation: "La serie de pasos que convierten el código fuente en un software ejecutable.", example: "Our build process is managed by Jenkins." }
    ],
    globalAccentLab: [
      {
        accent: "American English (Seattle)",
        speakerBio: "Michelle, DevOps Engineer from Seattle",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l05_accent_us.mp3",
        transcript: "In our SDLC, once the code is committed, a new build is kicked off in the CI pipeline. Then it's deployed to staging."
      },
      {
        accent: "British English (London)",
        speakerBio: "Simon, Engineering Manager from London",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l05_accent_uk.mp3",
        transcript: "So, our process is that the code is reviewed, then it's merged, and then the CD pipeline is triggered. After that, it's deployed to production."
      },
      {
        accent: "German English (Berlin)",
        speakerBio: "Ute, QA Engineer from Berlin",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b1_m07_l05_accent_de.mp3",
        transcript: "Our pipeline is fully automated. First, the tests are run. If they are passed, the new code is deployed."
      }
    ]
};