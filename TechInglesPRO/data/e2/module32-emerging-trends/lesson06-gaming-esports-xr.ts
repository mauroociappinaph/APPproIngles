import { Lesson } from '../../../../types';

export const lesson06: Lesson = {
    title: "Gaming, eSports & XR Narrative",
    grammar: {
        title: "Describing Mechanics, Explaining Game Flows & Storytelling",
        explanation: "Use the present simple to describe game mechanics ('The player collects coins'). Use imperatives for instructions ('Press X to jump'). Use narrative tenses for storytelling.",
        examples: [
            "In this game, the player **explores** a vast open world.",
            "To win, you **must defeat** the final boss.",
            "The story **began** long ago, when the two kingdoms **were** at war."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "In this game, the player ___ a vast open world.",
            options: ["explore", "explores", "is exploring"],
            answer: "explores"
        }
    },
    vocabulary: [
        { item: "game engine", explanation: "A software framework designed for the creation and development of video games (e.g., Unity, Unreal Engine).", example: "We are building the game on the Unreal Engine." },
        { item: "leaderboard", explanation: "A scoreboard showing the rankings of the top players.", example: "I'm in the top 10 on the global leaderboard." },
        { item: "NPC (Non-Player Character)", explanation: "Any character in a game that is not controlled by a player.", example: "You need to talk to the NPC to get the next quest." },
        { item: "player", explanation: "A person who plays a video game.", example: "This is a multiplayer game with up to 16 players." },
        { item: "XR (Extended Reality)", explanation: "An umbrella term for all immersive technologies, including VR and AR.", example: "XR is changing the way we tell stories." },
        { item: "VR (Virtual Reality)", explanation: "A completely immersive experience that shuts out the physical world.", example: "The game requires a VR headset." },
        { item: "AR (Augmented Reality)", explanation: "Overlays digital information onto the real world.", example: "Pokémon GO is a famous example of an AR game." },
        { item: "asset", explanation: "Any individual piece of content in a game, like a 3D model, sound, or texture.", example: "We need to create the 3D assets for the main character." },
        { item: "gamification", explanation: "The application of typical elements of game playing (e.g., point scoring, competition with others, rules of play) to other areas of activity.", example: "We use gamification in our learning app to increase engagement." },
        { item: "extreme gaming", explanation: "A subculture of gaming that involves long hours, high-stakes competition, and a professional level of dedication.", example: "The world of professional eSports is a form of extreme gaming." },
    ],
    scenario: "You are a game designer. Pitch your idea for a new XR narrative game to a publisher. Explain the core mechanics, the story, and the technology you will use.",
    speaking: "Simulate a live eSports tournament commentary. Describe the action as it happens, using specific game terminology.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "game loop", explanation: "The core sequence of actions in a game that repeats.", example: "The game loop is: explore, fight, upgrade." },
        { item: "open world", explanation: "A type of game design where a player can roam freely through a large virtual world.", example: "Our next project is an open-world RPG." }
    ],
    didYouKnow: "The global eSports market is a billion-dollar industry, with professional players competing in massive arenas for millions of dollars in prize money. It has its own ecosystem of teams, leagues, coaches, and commentators, just like traditional sports.",
};