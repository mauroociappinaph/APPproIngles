import { Lesson } from '../../../types';

export const lesson03: Lesson = {
    title: "Following Instructions",
    grammar: {
        title: "Imperatives for Instructions",
        explanation: "We use the imperative form (the base form of the verb) to give orders or instructions. It is simple and direct.",
        usage: "Imperatives are the foundation of technical instructions. You will see them in every README file, tutorial, and command line guide (e.g., '**Run** the script', '**Install** the dependencies').",
        examples: ["**Open** the terminal.", "**Run** the script.", "**Install** the dependencies."],
        commonMistakes: [
            {
                incorrect: "You open the terminal.",
                correct: "Open the terminal.",
                explanation: "When giving a command or instruction, the imperative form does not use a subject ('you')."
            },
            {
                incorrect: "Please to install the dependencies.",
                correct: "Please install the dependencies.",
                explanation: "The imperative is just the base form of the verb. Don't add 'to' before it."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "___ the dependencies.",
            options: ["To install", "You install", "Install"],
            answer: "Install"
        }
    },
    vocabulary: [
        { item: "command", explanation: "An instruction given to a computer program.", example: "Enter the 'git clone' command.", pronunciation: "/kəˈmɑːnd/" },
        { item: "terminal", explanation: "A text-based interface for running commands on the operating system.", example: "Open your terminal and type 'npm install'.", pronunciation: "/ˈtɜːrmɪnəl/" },
        { item: "line", explanation: "A row of text, especially in a code file or terminal.", example: "There is an error on line 42." },
        { item: "argument", explanation: "A value passed to a command or function.", example: "The '-v' argument shows the version.", pronunciation: "/ˈɑːrɡjumənt/" },
        { item: "script", explanation: "A file containing a sequence of commands to be executed.", example: "I wrote a script to automate the process.", pronunciation: "/skrɪpt/" },
        { item: "dependency", explanation: "A software library or package that your code depends on to function.", example: "First, you need to install all the dependencies.", pronunciation: "/dɪˈpɛndənsi/" },
        { item: "carefully", explanation: "With great attention to detail; cautiously.", example: "Follow these instructions carefully.", pronunciation: "/ˈkɛərfəli/" },
        { item: "Could you repeat the command?", explanation: "Ask someone to repeat a command or instruction.", example: "A: 'Type 'npm install'.' B: 'Sorry, could you repeat the command?'" },
        { item: "Could you spell that?", explanation: "Ask someone to spell a difficult command or file name.", example: "A: 'Run the 'chmod' command.' B: 'Could you spell that?'" },
        { item: "What does 'dependency' mean?", explanation: "Ask for the meaning of a technical term in an instruction.", example: "The first step is 'install the dependency'. What does 'dependency' mean?" }
    ],
    scenario: "Follow a tutorial to install a new tool.",
    speaking: "First, open the terminal. Then, run the command 'npm install' to install the packages.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "walk through", explanation: "To guide someone through a process step-by-step.", example: "Let me walk you through the installation process." },
        { item: "try out", explanation: "To test something to see if it works or if you like it.", example: "I'm going to try out this new code editor." },
        { item: "run into", explanation: "To encounter a problem or difficulty unexpectedly.", example: "I run into an error when I try to install the library." }
    ],
    compoundWords: [
        { item: "command line", explanation: "The text-based interface where you type commands. A synonym for terminal.", example: "I prefer to use the command line for Git." },
        { item: "version control", explanation: "A system that records changes to a file or set of files over time so that you can recall specific versions later.", example: "Git is a popular version control system." }
    ],
    didYouKnow: "The project's 'README.md' file is the most important set of instructions for any developer. It typically tells you how to install, configure, and run the project for the first time. Following these instructions carefully is the first step in contributing to any new codebase."
};
