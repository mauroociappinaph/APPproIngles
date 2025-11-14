import { Lesson } from '../../../../types';

export const lesson13: Lesson = {
    title: "Software Internationalization (i18n)",
    grammar: {
        title: "Reporting i18n Bugs & Translation Requests",
        explanation: "When reporting internationalization (i18n) bugs, be precise about the language, locale, and expected behavior. Use simple present to describe the current state and polite requests for what is needed.\n\n- **Reporting Bugs**: 'The date format **is** incorrect for the 'de-DE' locale.'\n- **Requesting Translations**: '**Could we get** a translation for this string?'",
        examples: [
            "The text on the 'Submit' button **overflows** in the German version.",
            "The currency symbol **is** missing for the Japanese (ja-JP) locale.",
            "**We need** a translation for the new error message in Spanish and French.",
            "In the Arabic version, the layout **does not flip** to right-to-left (RTL)."
        ],
        commonMistakes: [
            {
                incorrect: "The text overflows on the German version.",
                correct: "The text overflows in the German version.",
                explanation: "When referring to a specific language version or locale as a context, use the preposition 'in'."
            },
            {
                incorrect: "The layout doesn't flips to RTL.",
                correct: "The layout doesn't flip to RTL.",
                explanation: "After the auxiliary 'doesn't' (or 'don't'), always use the base form of the verb ('flip'), not the third-person form ('flips')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "In the Arabic version, the layout ___ to right-to-left (RTL).",
            options: ["not flip", "doesn't flips", "does not flip"],
            answer: "does not flip"
        }
    },
    vocabulary: [
        { item: "i18n (Internationalization)", explanation: "The process of designing a software application so that it can be adapted to various languages and regions without engineering changes.", example: "Good i18n is the first step before localization." },
        { item: "l10n (Localization)", explanation: "The process of adapting internationalized software for a specific region or language by translating text and adding locale-specific components.", example: "The l10n team is working on the French translation." },
        { item: "locale", explanation: "A set of parameters that defines the user's language, region, and any special variant preferences.", example: "'en-US' is the locale for English in the United States." },
        { item: "string", explanation: "A piece of text that needs to be translated.", example: "The developer needs to externalize all user-facing strings." },
        { item: "translate", explanation: "To express the sense of words or text in another language.", example: "We need to translate the new UI strings." },
        { item: "language pack", explanation: "A set of files that provides translations for a specific language.", example: "The user can download the Spanish language pack." },
        { item: "region", explanation: "A geographical area, used to define locale-specific formats like currency and dates.", example: "The date format is different in the European region." },
    ],
    scenario: "You are debugging an i18n issue. A user from Brazil ('pt-BR' locale) reports that the currency is showing as '$' instead of 'R$'. Write a bug report for an international team, clearly explaining the problem and the expected behavior.",
    speaking: "Role-play: Report a translation bug in a daily stand-up. 'Hi team, I'm working on an i18n bug. In the German locale, the translated string for 'Save Changes' is too long and it's breaking the button layout. I need to coordinate with the UX team to find a solution.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "roll out", explanation: "(Recycled) To release a new feature or version.", example: "We will roll out the new language pack to users next week." },
    ],
    compoundWords: [
        { item: "character encoding", explanation: "A system that pairs characters from a given set with something else, like a sequence of numbers or electrical pulses, to facilitate the storage and transmission of text.", example: "UTF-8 is a common character encoding that supports most languages." },
        { item: "right-to-left (RTL)", explanation: "A writing system where writing starts from the right of the page and continues to the left, like Arabic and Hebrew.", example: "Our CSS needs to support RTL layouts for the Arabic version." }
    ],
    didYouKnow: "The numbers in 'i18n' and 'l10n' are a type of numeronym. They represent the number of letters between the first and last letter of the word. 'Internationalization' has 'i', then 18 letters, then 'n'.",
    readingActivity: {
        title: "Reading: An i18n Bug Report",
        text: "**Title**: [i18n] Incorrect date format for 'fr-FR' locale\n\n**Description**:\nIn the user dashboard, the date 'December 25, 2024' is displayed.\n\n**Steps to Reproduce**:\n1. Set the application language/locale to French (France).\n2. Navigate to the user dashboard.\n3. Observe the date display.\n\n**Expected Result**:\nThe date should be displayed in the DD/MM/YYYY format, as is standard for the 'fr-FR' locale. e.g., '25/12/2024'.\n\n**Actual Result**:\nThe date is displayed in the American MM/DD/YYYY format.",
        comprehensionQuestions: [
            { question: "What is the problem?", answer: "The date format is incorrect for the French locale." },
            { question: "What is the correct format that is expected?", answer: "The DD/MM/YYYY format." }
        ]
    }
};