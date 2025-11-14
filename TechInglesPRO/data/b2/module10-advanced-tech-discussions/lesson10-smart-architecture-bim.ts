import { Lesson } from '../../../../types';

export const lesson10: Lesson = {
    title: "Smart Cities, IoT & BIM",
    grammar: {
        title: "Presenting Proposals & Analyzing Systems",
        explanation: "Use the Present Simple and Passive Voice to describe how systems work ('Sensors are monitored...'). Use future tenses ('will', 'going to') to present proposals and projected outcomes ('This will reduce traffic by 20%').",
        examples: [
            "Data from thousands of IoT sensors **is collected** in real-time.",
            "The central dashboard **visualizes** the city's energy consumption.",
            "We **are going to propose** a new smart traffic management system.",
            "This automation **will improve** the efficiency of public services."
        ],
        commonMistakes: [
            {
                incorrect: "Data from IoT sensors are collected.",
                correct: "Data from IoT sensors is collected.",
                explanation: "'Data' is often treated as an uncountable noun in modern English, so it takes a singular verb ('is'). While 'data are' is technically correct in some academic contexts, 'data is' is far more common in business and tech."
            },
            {
                incorrect: "This automation will to improve efficiency.",
                correct: "This automation will improve efficiency.",
                explanation: "After modal verbs like 'will', use the base form of the verb without 'to'."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Data from thousands of IoT sensors ___ collected in real-time.",
            options: ["is", "are", "be"],
            answer: "is"
        }
    },
    vocabulary: [
        { item: "smart city", explanation: "An urban area that uses different types of electronic methods and sensors to collect data to manage assets, resources and services efficiently.", example: "The goal is to transform our city into a leading smart city." },
        { item: "IoT (Internet of Things)", explanation: "The network of physical devices, vehicles, home appliances and other items embedded with electronics, software, sensors, and connectivity which enables these objects to connect and exchange data.", example: "Our smart city project relies on a massive IoT network." },
        { item: "sensor", explanation: "A device that detects or measures a physical property and records, indicates, or otherwise responds to it.", example: "We will install temperature and occupancy sensors throughout the building." },
        { item: "automation", explanation: "The use of technology to perform tasks with reduced human intervention.", example: "Automation of the lighting system will save energy." },
        { item: "dashboard", explanation: "A user interface that organizes and presents information in a way that is easy to read.", example: "The city operators will monitor everything from a central dashboard." },
        { item: "BIM (Building Information Modeling)", explanation: "A process for creating and managing digital representations of physical places.", example: "Our firm uses BIM for all major projects." },
        { item: "blueprint", explanation: "A design plan or technical drawing.", example: "The first step is to digitize the existing blueprints." },
        { item: "3D model", explanation: "A three-dimensional representation of an object or building.", example: "The BIM software creates a detailed 3D model." },
        { item: "simulation", explanation: "(Recycled) An imitation of a real-world process, used here to test urban designs.", example: "We ran a simulation to model traffic flow." },
    ],
    scenario: "You are a tech consultant presenting a proposal for a smart city solution to an international municipal board. You need to explain how your IoT platform will work and present a prototype of the management dashboard.",
    speaking: "First, the blueprint is digitized to create a 3D model in the BIM software. Then, our IoT sensors will collect real-time data on traffic and energy use. This data is visualized on a central dashboard, which will enable automation and significantly improve city services.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "lay out", explanation: "To explain or present something clearly.", example: "Let me lay out the plan for the smart lighting initiative." },
        { item: "factor in", explanation: "To include something when you are doing a calculation or making a decision.", example: "We need to factor in the cost of the IoT sensor network." }
    ],
    compoundWords: [
        { item: "energy efficiency", explanation: "The goal to reduce the amount of energy required to provide products and services.", example: "The simulation will help us maximize the building's energy efficiency." },
        { item: "data visualization", explanation: "The graphical representation of information and data.", example: "The sensor dashboard will provide real-time data visualization." }
    ],
    didYouKnow: "BIM is more than just a 3D model. It's often called a 'digital twin' of a building or even a whole city. This digital twin can be used throughout the asset's entire lifecycle, from initial design and construction to ongoing maintenance, management, and even eventual demolition.",
    functionalChunks: {
        title: "Functional Chunks: Presenting an IoT Project",
        chunks: [
            { chunk: "As you can see from the dashboard prototype...", usage: "To direct attention to a visual aid." },
            { chunk: "The simulation allows us to forecast...", usage: "To explain the benefit of running a simulation." },
            { chunk: "This real-time data will enable us to...", usage: "To connect the sensor data to a future benefit." },
            { chunk: "The key advantage of this IoT solution is...", usage: "To state the main selling point of the technology." }
        ]
    },
    readingActivity: {
        title: "Reading: Smart Building Proposal",
        text: "Our proposal is to create a 'digital twin' of the municipal building using BIM. First, the original blueprints **are digitized** to create a detailed 3D model. Then, a network of IoT sensors **will be installed**. These sensors **will collect** data on energy use, temperature, and room occupancy.\n\nThis real-time data **is visualized** on a central dashboard. Using this dashboard, the building management system **will automate** lighting and heating. We project that this **will reduce** energy consumption by up to 30%. We **are going to present** a full simulation next week.",
        comprehensionQuestions: [
            { question: "What will the IoT sensors collect data on?", answer: "Energy use, temperature, and room occupancy." },
            { question: "What is the projected reduction in energy consumption?", answer: "Up to 30%." }
        ]
    }
};