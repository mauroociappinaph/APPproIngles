import { Lesson } from '../../../types';

export const lesson04: Lesson = {
    title: "Commands & Shortcuts",
    grammar: {
        title: "Imperatives for Commands",
        explanation: "Usamos el imperativo para dar instrucciones claras y directas sobre comandos y atajos de teclado.\n\n- **Press**: para presionar y soltar una tecla.\n- **Hold / Hold down**: para mantener una tecla presionada mientras se presiona otra.\n- **Release**: para dejar de presionar una tecla.",
        examples: [
            "**Press** the Enter key.",
            "**Hold down** the 'Ctrl' key and **press** 'S' to save.",
            "**Type** your password, then **press** Enter."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "To save a file using a shortcut, you should hold down 'Ctrl' and ___ 'S'.",
            options: ["release", "press", "hold"],
            answer: "press"
        }
    },
    vocabulary: [
        { item: "shortcut / keyboard shortcut", explanation: "Una combinación de teclas que realiza una tarea rápidamente.", example: "What's the shortcut for 'copy'?" },
        { item: "command", explanation: "Una instrucción para la computadora.", example: "The 'save' command is Ctrl+S." },
        { item: "key", explanation: "Una tecla individual en el teclado.", example: "Press the 'Escape' key." },
        { item: "Ctrl / Cmd (Control / Command)", explanation: "Teclas modificadoras usadas en la mayoría de los atajos.", example: "On Windows, use Ctrl. On Mac, use Cmd." },
        { item: "Alt / Option", explanation: "Otra tecla modificadora.", example: "Hold Alt and click to select multiple lines." },
        { item: "Shift", explanation: "Una tecla usada para escribir mayúsculas o para otros atajos.", example: "Hold Shift to select text." },
        { item: "copy", explanation: "Copiar texto o un archivo.", example: "The shortcut for 'copy' is Ctrl+C." },
        { item: "paste", explanation: "Pegar el texto o archivo que has copiado.", example: "Now, paste the text into the document with Ctrl+V." },
        { item: "save", explanation: "Guardar tu trabajo.", example: "Don't forget to save your file." },
        { item: "undo", explanation: "Revertir la última acción.", example: "If you make a mistake, just press Ctrl+Z to undo." },
    ],
    scenario: "Un compañero de equipo te pregunta por chat cómo puede hacer una tarea común (como copiar, pegar o guardar) usando el teclado.",
    speaking: "To copy the text, first select it with your mouse. Then, hold down the Control key and press the C key. To paste it, hold down Control and press V.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "key combination", explanation: "Un conjunto de teclas presionadas juntas para realizar una acción.", example: "That's a useful key combination to know." }
    ],
    didYouKnow: "The famous 'copy' and 'paste' commands (Ctrl+C, Ctrl+V) were invented by Larry Tesler at Xerox PARC in the 1970s. His goal was to make computers more user-friendly."
};
