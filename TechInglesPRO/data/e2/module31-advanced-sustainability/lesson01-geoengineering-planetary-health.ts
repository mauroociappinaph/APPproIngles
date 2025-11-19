import { Lesson } from '@/types';

export const lesson01: Lesson = {
    title: "Geoengineering & Planetary Health",
    grammar: {
        title: "Advocacy for Geoengineering & Impact Analysis",
        explanation: "Advocating for or against high-stakes topics like geoengineering requires persuasive, evidence-based language. This involves using conditional structures to discuss potential outcomes and objective language to present impact analysis.\n\n- **Persuasive Conditionals**: 'If we **were to** implement solar radiation management, it **could** lower global temperatures, but the unintended consequences **might be** catastrophic.'\n- **Objective Reporting**: 'Data from the simulation **indicates** a 15% reduction in arctic ice melt, **however**, it also **shows** a significant disruption to regional weather patterns.'",
        examples: [
            "**One must weigh** the immediate benefits against the long-term, irreversible risks.",
            "The data **compellingly suggests that** without intervention, we will cross a critical tipping point.",
            "**Advocates argue that** this is a necessary evil, **while critics point to** the immense potential for error."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To present a balanced argument, one must ___ the immediate benefits against the long-term risks.",
            options: ["choose", "weigh", "ignore"],
            answer: "weigh"
        }
    },
    vocabulary: [
        { item: "geoengineering", explanation: "Deliberate large-scale intervention in the Earth's natural systems to counteract climate change. (IPA pronunciation guide. Main stress is on the 'NEER' syllable).", example: "Solar radiation management is a controversial form of geoengineering.", pronunciation: "/ˌdʒiːoʊˌɛndʒɪˈnɪərɪŋ/" },
        { item: "planetary health", explanation: "The health of human civilization and the state of the natural systems on which it depends. (IPA pronunciation guide. Main stress is on 'PLAN' in planetary).", example: "Geoengineering projects could have unforeseen impacts on planetary health.", pronunciation: "/ˈplænɪtəri hɛlθ/" },
        { item: "ecosystem AI", explanation: "Artificial intelligence models designed to simulate, monitor, and manage complex ecosystems. (IPA pronunciation guide. Main stress is on 'E' in ecosystem).", example: "An ecosystem AI could be used to model the effects of a geoengineering project.", pronunciation: "/ˈiːkoʊˌsɪstəm eɪ aɪ/" },
        { item: "solar radiation management (SRM)", explanation: "A type of geoengineering which aim to reflect sunlight to cool the planet. (IPA pronunciation guide. Main stress is on 'A' in radiation and 'MAN' in management).", example: "Injecting aerosols into the stratosphere is one proposed method of SRM.", pronunciation: "/ˈsoʊlər ˌreɪdiˈeɪʃən ˈmænɪdʒmənt/" },
        { item: "carbon cycle", explanation: "The series of processes by which carbon compounds are interconverted in the environment. (IPA pronunciation guide. Main stress is on 'CAR' in carbon).", example: "Large-scale geoengineering could disrupt the global carbon cycle.", pronunciation: "/ˈkɑːrbən ˈsaɪkəl/" },
        { item: "climate resilience", explanation: "The ability to anticipate, prepare for, and respond to hazardous events, trends, or disturbances related to climate.", example: "Building climate resilience is a key goal for coastal cities." },
        { item: "Could you repeat the ethical concern?", explanation: "Pide que aclaren un punto en un debate de alto riesgo.", example: "Could you repeat the ethical concern regarding moral hazards?" },
        { item: "Could you spell 'geoengineering'?", explanation: "Pide que deletreen un término científico complejo.", example: "Could you spell 'geoengineering'?" },
        { item: "What does 'solar radiation management' involve?", explanation: "Pide una aclaración de un método de geoingeniería específico.", example: "What does 'solar radiation management' actually involve?" }
    ],
    scenario: "You are on a UN scientific panel. Present a balanced, two-minute argument on the resolution: 'Humanity should begin controlled, small-scale geoengineering experiments.' Address both the potential rewards and the grave ethical risks.",
    speaking: "Practice for the geoengineering panel. Start by saying: 'While the potential to reverse climate change is significant, the ethical ramifications of geoengineering demand our utmost caution...'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "factor in", explanation: "(Recycled) To include or consider a particular fact or factor.", example: "We must factor in the potential for weaponization of this technology." },
        { item: "scale up", explanation: "(Recycled) To increase the size, amount, or importance of something.", example: "The primary risk is if a small-scale experiment is scaled up too quickly." }
    ],
    compoundWords: [
        { item: "tipping point", explanation: "(Recycled) The point at which a series of small changes or incidents becomes significant enough to cause a larger, more important change.", example: "Some scientists believe we are close to an irreversible climate tipping point." },
        { item: "moral hazard", explanation: "(Recycled) Lack of incentive to guard against risk where one is protected from its consequences.", example: "Geoengineering could create a moral hazard, reducing the incentive to cut emissions." }
    ],
    didYouKnow: "Some proposed geoengineering techniques, like stratospheric aerosol injection, are inspired by large volcanic eruptions such as Mount Pinatubo in 1991, which temporarily cooled the planet by about 0.5°C. Abstract from 'Geosystems Journal' Our latest simulation of stratospheric aerosol injection (SAI) indicates a potential 0.8°C reduction in mean global temperatures within a decade. However, the model also shows a significant and potentially irreversible disruption to the Asian monsoon cycle. The data compellingly suggests that while the cooling effects are achievable, the regional climatic ramifications must be considered a critical risk factor. What is the potential temperature reduction mentioned in the abstract?",
            { question: "What is the main risk identified by the simulation?", answer: "A significant and potentially irreversible disruption to the Asian monsoon cycle." }
        ]
    },
    listeningActivity: {
        title: "News Report: Global Climate Summit",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/e2_m31_l01_listening.mp3",
        transcript: "Tensions were high today at the summit as advocates argued that geoengineering is a necessary last resort, while critics pointed to the immense potential for unintended consequences. The debate centers on one key question: do we have the right to conduct experiments on our only planet?",
        comprehensionQuestions: [
            { question: "What do advocates of geoengineering argue?", answer: "That it is a necessary last resort." },
            { question: "What is the key concern of the critics?", answer: "The immense potential for unintended consequences." }
        ]
    },
    pronunciationClinic: {
        title: "Pronunciation Clinic: Debating Geoengineering",
        explanation: "These are complex, multi-syllable words. Mastering the stress is key.",
        examples: [
            { term: "ge-o-en-gi-neer-ing", phonetic: "/ˌdʒiːoʊˌɛndʒɪˈnɪərɪŋ/", tip: "Primary stress on 'neer'. It's a long word, so break it down: G-O-ENGINEERING." },
            { term: "ram-i-fi-ca-tions", phonetic: "/ˌræmɪfɪˈkeɪʃənz/", tip: "Stress on the 'ca' syllable: ram-i-fi-CA-tions." },
            { term: "ca-tas-troph-ic", phonetic: "/ˌkætəˈstrɒfɪk/", tip: "Stress on the 'stroph' syllable: ca-ta-STROPH-ic." }
        ]
    },
    globalAccentLab: [
        {
            accent: "American English (US)",
            speakerBio: "Dr. Anya Sharma, Climate Scientist (Advocate)",
            audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/e2_m31_l01_accent_us.mp3",
            transcript: "Look, the data compellingly suggests we're out of time. If we were to implement small-scale SRM, we could buy ourselves a decade to decarbonize. It's a calculated risk we have to take."
        },
        {
            accent: "British English (UK)",
            speakerBio: "Sir Richard Ames, Ethicist (Critic)",
            audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/e2_m31_l01_accent_uk.mp3",
            transcript: "One must weigh the benefits against the risks. We're talking about tinkering with a planetary system we barely understand. The potential for catastrophic, irreversible error is simply too high. It's a moral hazard."
        },
        {
            accent: "German English (DE)",
            speakerBio: "Dr. Klaus Richter, Policy Advisor (Ethicist)",
            audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/e2_m31_l01_accent_de.mp3",
            transcript: "The core ethical dilemma is this: who gives us the right to make this decision for the entire planet? The ramifications for one country could be a disaster for another. This is not a technical problem, it is a governance problem."
        }
    ],
    functionalChunks: {
    title: ${chunksMatch[0].match(/title:s*"([^"]*)"/)[1] ? JSON.stringify(chunksMatch[0].match(/title:s*"([^"]*)"/)[1]) : '"Functional Chunks"'},
    chunks: [
                    {
          chunk: "One must weigh the [benefits] against the [risks].",
          usage: "To frame a trade-off in a formal debate."
        },        {
          chunk: "The data compellingly suggests that...",
          usage: "To present evidence with a strong sense of conviction."
        },        {
          chunk: "While proponents argue [X], critics point to [Y].",
          usage: "To present both sides of a controversial argument."
        },        {
          chunk: "The core ethical dilemma is...",
          usage: "To identify and focus on the central moral issue."
        },        {
          chunk: "The potential for unintended consequences cannot be overstated.",
          usage: "To emphasize the seriousness of unknown risks."
        },]
  }
};