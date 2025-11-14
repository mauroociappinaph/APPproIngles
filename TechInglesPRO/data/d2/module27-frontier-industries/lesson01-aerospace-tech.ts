import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "Aerospace & Aeronautics Tech",
    grammar: {
        title: "Reporting Telemetry & Procedural Language",
        explanation: "Use precise, passive voice for reporting data ('Telemetry was received...'). Use imperatives and 'shall' for procedural instructions in mission-critical contexts.",
        examples: [
            "The satellite's telemetry **indicates** a stable orbit.",
            "The drone **shall maintain** its current trajectory.",
            "**Report** any anomalies in the payload data immediately."
        ],
        commonMistakes: [
            {
                incorrect: "The telemetry indicate a stable orbit.",
                correct: "The satellite's telemetry indicates a stable orbit.",
                explanation: "'Telemetry' is a singular, uncountable noun and therefore takes a singular verb ('indicates')."
            },
            {
                incorrect: "The drone must to maintain its trajectory.",
                correct: "The drone shall maintain its current trajectory.",
                explanation: "For mission-critical, formal procedures, 'shall' is the standard for a strict requirement, and it is more formal than 'must'. After a modal, use the base verb without 'to'."
            }
        ]
    },
    vocabulary: [
        { item: "satellite", explanation: "An artificial body placed in orbit around the earth or another planet in order to collect information or for communication.", example: "The satellite is transmitting telemetry data." },
        { item: "telemetry", explanation: "The process of recording and transmitting the readings of an instrument.", example: "We are receiving real-time telemetry from the probe." },
        { item: "drone", explanation: "An unmanned aircraft.", example: "The drone is used for aerial surveillance." },
        { item: "orbit", explanation: "The curved path of a celestial object or spacecraft around a star, planet, or moon.", example: "The spacecraft has entered a stable orbit." },
        { item: "trajectory", explanation: "The path followed by a projectile flying or an object moving under the action of given forces.", example: "We need to calculate the rocket's trajectory." },
        { item: "payload", explanation: "The carrying capacity of an aircraft or launch vehicle, usually measured in terms of weight.", example: "The payload for this mission is a communication satellite." },
        { item: "Cosmos API", explanation: "A specific (fictional) API for interacting with space-related data.", example: "You can query the satellite's position using the Cosmos API." }
    ],
    scenario: "You are in a mission control room during a satellite launch. Simulate the process: report the telemetry data at key stages and give procedural instructions to the flight dynamics officer.",
    speaking: "Role-play: You are presenting a flight plan analysis to the engineering board. 'The projected trajectory will place the satellite in the correct orbit. The payload telemetry will be monitored via the Cosmos API throughout the mission.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "flight plan", explanation: "A document detailing a planned journey for an aircraft or spacecraft.", example: "The flight plan has been approved by mission control." },
        { item: "mission control", explanation: "The central command center for a space mission.", example: "All communications go through mission control." }
    ],
    didYouKnow: "Telemetry is crucial for space missions. NASA's Voyager 1, launched in 1977, is still sending back telemetry data from interstellar space, over 23 billion kilometers from Earth. The signals, traveling at the speed of light, take more than 21 hours to reach us.",
    readingActivity: {
        title: "Reading: Mission Control Log",
        text: "T-minus 60 seconds. All systems are green.\nFlight Director: 'Confirm payload status.'\nPayload Officer: 'Payload telemetry indicates all systems are nominal.'\nFlight Director: 'Proceed with countdown.'\n...\nT-plus 5 minutes. Main engine cut-off confirmed.\nFlight Dynamics Officer: 'The trajectory is nominal. We have achieved preliminary orbit.'\nFlight Director: 'Excellent. The spacecraft shall now enter its autonomous sequence. Report any anomalies immediately.'",
        comprehensionQuestions: [
            { question: "What did the payload telemetry indicate before launch?", answer: "That all systems were nominal (normal)." },
            { question: "What is the formal instruction given by the Flight Director after achieving orbit?", answer: "'The spacecraft shall now enter its autonomous sequence. Report any anomalies immediately.'" }
        ]
    }
};