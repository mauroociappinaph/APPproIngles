import { Lesson } from '../../../../types';

export const lesson09: Lesson = {
    title: "Robotic Automation & Multimodal AI",
    grammar: {
        title: "Instructional & Process Description Language",
        explanation: "Use clear, sequential language and imperatives to describe automation workflows. Use present simple to describe the capabilities of multimodal AI.",
        examples: [
            "**First, the robot's sensors** detect the object. **Then, the arm** picks it up.",
            "This multimodal model **can generate a video** from a text description and a sample image.",
            "**Tell the AI** 'Create a video of a cat playing piano in the style of Van Gogh.'",
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "This multimodal model ___ a video from a text description.",
            options: ["can generate", "can to generate", "generates"],
            answer: "can generate"
        }
    },
    vocabulary: [
        { item: "robotics", explanation: "The branch of technology that deals with the design, construction, operation, and application of robots.", example: "The field of robotics is advancing quickly." },
        { item: "automation", explanation: "(Recycled) The use of technology to perform tasks with minimal human intervention.", example: "We are implementing factory automation to improve efficiency." },
        { item: "sensor", explanation: "(Recycled) A device that detects or measures a physical property.", example: "The robot uses lidar sensors for navigation." },
        { item: "voice generation", explanation: "The artificial production of human speech.", example: "The AI's voice generation is incredibly realistic." },
        { item: "video generation", explanation: "The use of AI to create video content from text or image prompts.", example: "AI video generation is a new and powerful creative tool." },
        { item: "multimodal model", explanation: "An AI model that can process and understand information from multiple modalities, such as text, images, and audio, simultaneously.", example: "Gemini is a powerful multimodal model." }
    ],
    scenario: "You are a solutions architect. Design a robotic workflow for a warehouse, then create a multimodal prompt to generate a simulation video of the robot in action.",
    speaking: "Simulate a live demo of a robot that responds to voice and visual commands. 'Robot, show me the red box. Now, pick it up and place it on the green platform.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "flowchart", explanation: "A diagram of the sequence of movements or actions of people or things involved in a complex system.", example: "I've designed a flowchart for the robotic automation process." },
        { item: "human-robot interaction", explanation: "The study of interactions between humans and robots.", example: "Improving human-robot interaction is key to safety and efficiency." }
    ],
    didYouKnow: "Multimodal AI like Google's Gemini can understand and operate across text, images, audio, video, and code. This allows for new forms of interaction, like pointing your phone at a math problem on a piece of paper and asking the AI to solve it and explain the steps.",
};