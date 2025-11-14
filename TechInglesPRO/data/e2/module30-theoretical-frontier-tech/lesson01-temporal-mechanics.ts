import { Lesson } from '../../../../types';

export const lesson01: Lesson = {
    title: "Temporal Mechanics & AI Paradoxes",
    grammar: {
        title: "Hypothetical Scenarios & Advanced Narration",
        explanation: "Discussing time travel requires mastering complex hypotheticals and narrative control.\n\n- **Mixed Conditionals**: To describe paradoxes where a past action has an unreal present result ('If you **had prevented** your parents from meeting, you **wouldn't exist** now.').\n- **Advanced Narration**: Using narrative tenses (Past Perfect, etc.) to describe events across different timelines or within a loop.\n- **Reporting Loops**: Using iterative language to describe recurring events ('Each time the loop reset, the AI **would retain** a fragment of memory.').",
        examples: [
            "If the AI **had sent** the data back, its own creation **might never have happened**.",
            "The temporal agent reported that by the time she **arrived**, the timeline **had already been altered**.",
            "The system was caught in a causality loop; every **preemptive response** it made **was** the event that **triggered** the crisis it **was trying to** prevent."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Complete the mixed conditional: If the AI had sent the data back, its own creation ___ never have happened.",
            options: ["will", "would", "might"],
            answer: "might"
        }
    },
    vocabulary: [
        { item: "time travel", explanation: "The action of traveling through time into the past or the future.", example: "The energy cost of time travel is astronomical." },
        { item: "paradox", explanation: "(Recycled) A seemingly absurd or self-contradictory statement or proposition that when investigated or explained may prove to be well founded or true.", example: "The Grandfather Paradox is a classic thought experiment in time travel." },
        { item: "timeline", explanation: "(Recycled) A sequence of related events arranged in chronological order.", example: "Changing a past event could create an alternate timeline." },
        { item: "causality", explanation: "(Recycled) The relationship between cause and effect.", example: "Time travel poses a significant threat to linear causality." },
        { item: "temporal agent", explanation: "An entity, often an AI, designed to operate within or across different points in time.", example: "The temporal agent's mission is to correct paradoxes." },
        { item: "time dilation", explanation: "(Recycled) The slowing of time for an object in motion, as predicted by relativity.", example: "At near-light speeds, time dilation becomes a significant factor for any temporal agent." },
        { item: "retrocausality", explanation: "A concept where an effect precedes its cause in time.", example: "The AI's preemptive response seems to be an example of retrocausality." },
        { item: "AI paradox", explanation: "A paradoxical situation arising from the actions or nature of an AI, such as an AI preventing its own existence.", example: "The Bootstrap Paradox for an AI is a classic AI paradox." },
        { item: "simulation", explanation: "(Recycled) An imitation of a situation or process.", example: "We are running a simulation to predict the effects of altering the timeline." },
        { item: "wormhole", explanation: "(Recycled) A hypothetical structure of space-time envisioned as a tunnel connecting two separate points.", example: "The simulation suggests a wormhole could be used for temporal displacement." },
        { item: "AI prediction", explanation: "An AI's forecast of a future event based on data analysis.", example: "The AI's prediction has a 99.8% confidence interval." },
        { item: "preemptive response", explanation: "An action taken to counter a predicted threat before it materializes.", example: "The ethical dilemma is whether to authorize a preemptive response based on the AI's prediction." },
        { item: "AI mission protocols", explanation: "The set of rules governing an AI's behavior on an exploratory mission. (IPA pronunciation guide. Main stress is on 'MI' in mission and 'PRO' in protocols).", example: "The AI mission protocols include a non-interference directive.", pronunciation: "/eɪˈaɪ ˈmɪʃən ˈproʊtəˌkɔlz/" },
        { item: "Could you repeat the paradox?", explanation: "Pide que repitan la descripción de una paradoja temporal.", example: "That's mind-bending. Could you repeat the bootstrap paradox for me?" },
        { item: "Could you spell 'retrocausality'?", explanation: "Pide que deletreen un término de física teórica.", example: "Could you spell 'retrocausality'?" },
        { item: "What is a 'causality loop'?", explanation: "Pide una aclaración de un tipo específico de paradoja.", example: "What is a 'causality loop' and how is it different from other paradoxes?" }
    ],
    scenario: "You are a senior AI ethicist at a research lab. You must write a briefing document for a 'Temporal AI' project, outlining the potential paradoxes (like the Bootstrap Paradox) and proposing a set of ethical protocols for any 'preemptive response' the AI might suggest based on its predictions.",
    speaking: "Debate an extreme philosophical scenario: Suppose an AI predicts a catastrophic event. Its preemptive response to prevent it is a clear violation of human rights. What should its mission protocol be?",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "play out", explanation: "To happen or develop in a particular way.", example: "We need to simulate how this scenario would play out." },
        { item: "wipe out", explanation: "To eliminate something completely.", example: "A single change could wipe out an entire timeline." }
    ],
    compoundWords: [
        { item: "causality loop", explanation: "A sequence of events in which an event is among the causes of another event, which in turn is among the causes of the first-mentioned event.", example: "The AI is trapped in a causality loop, endlessly trying to prevent its own creation." },
        { item: "thought experiment", explanation: "(Recycled) An exercise of the imagination used to explore the potential consequences of a principle or theory.", example: "Time travel paradoxes are fascinating thought experiments." }
    ],
    didYouKnow: "One proposed solution to time travel paradoxes is the 'Novikov self-consistency principle'. It states that any events in a region of spacetime with closed timelike curves (i.e., time travel) are self-consistent. In other words, you can't create a paradox because the universe is structured in a way that prevents it. You can't kill your grandfather because something will inevitably stop you.",
    functionalChunks: {
        title: "Functional Chunks: Debating Temporal Concepts",
        chunks: [
            { chunk: "That leads to a classic grandfather paradox, doesn't it?", usage: "To identify a specific type of temporal paradox." },
            { chunk: "But wouldn't that create a causality violation?", usage: "To question the cause-and-effect logic of a scenario." },
            { chunk: "If we operate on the assumption of a multiverse...", usage: "To frame a solution based on a specific theoretical model." },
            { chunk: "The core issue is one of predestination versus free will.", usage: "To elevate the discussion to a philosophical level." },
            { chunk: "How can the AI's preemptive response be anything other than the cause itself?", usage: "To propose that an action intended to prevent an event is actually its cause." }
        ]
    }
};