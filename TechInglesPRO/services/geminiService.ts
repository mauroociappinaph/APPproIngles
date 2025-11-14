import { GoogleGenAI, Type, Content } from "@google/genai";
import { AISuggestions, VocabularyQuizItem } from '../types';
import { parseToon } from '../utils';

// Ensure API_KEY is available in the environment
if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

// Create a single, shared AI client instance (Singleton pattern)
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

/**
 * Gets feedback on a user's written text using a fast model.
 */
export const getGeminiFeedback = async (userText: string, scenario: string) => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `A student is practicing English for a tech job.
Scenario: "${scenario}"
Student's response: "${userText}"
Provide constructive feedback in Spanish on grammar, vocabulary, and relevance to the scenario. Keep it concise and encouraging. Start with a positive comment.`,
        });
        return { data: response.text, error: null };
    } catch (error) {
        console.error("Error getting Gemini feedback:", error);
        return { data: null, error: "Sorry, I couldn't process your request right now. Please try again later." };
    }
};

/**
 * Answers a complex question using a powerful model with thinking mode.
 */
export const askComplexQuestion = async (question: string, context: string) => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: `Context: A student is learning about "${context}".
Question: "${question}"
Please provide a detailed, clear explanation in Spanish suitable for an English language learner.`,
            config: {
                thinkingConfig: { thinkingBudget: 32768 }
            }
        });
        return { data: response.text, error: null };
    } catch (error) {
        console.error("Error asking complex question:", error);
        return { data: null, error: "Sorry, I encountered an error while thinking. Please try again." };
    }
};

/**
 * Gets an up-to-date example using Google Search grounding.
 */
export const getUpToDateExample = async (topic: string) => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Find a recent, real-world code snippet or tech news article summary in English that uses the term "${topic}". Then, explain briefly in Spanish why it's a good example.`,
            config: {
                tools: [{ googleSearch: {} }],
            },
        });

        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        const sources = groundingChunks?.map((chunk: any) => ({
            uri: chunk.web?.uri,
            title: chunk.web?.title,
        })).filter((s: any) => s.uri) || [];

        return {
            data: {
                text: response.text,
                sources: sources,
            },
            error: null
        };

    } catch (error) {
        console.error("Error getting grounded example:", error);
        return {
            data: null,
            error: "Sorry, I couldn't find a recent example. Please try again.",
        };
    }
};

/**
 * Generates a dialogue for practice.
 */
export const generateDialogue = async (topic: string, lessonContext: string, keyVocabulary: string[]) => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are an expert English teacher for developers. A student wants to practice with a dialogue.
The dialogue topic is: "${topic}".
The lesson's grammar focus is on: "${lessonContext}".
Key vocabulary to include if relevant: "${keyVocabulary.join(', ')}".

Generate a short, natural-sounding dialogue in English between two tech professionals. The dialogue must be relevant to the topic and subtly incorporate the lesson's grammar and vocabulary.
Return the dialogue in TOON format. Example: dialogue(speaker, line): ["Alex", "Hi Ben! How's it going?"] ["Ben", "Not bad, Alex. Just working on this bug."]`,
        });

        const toonText = response.text.trim();
        try {
            const parsed = parseToon(toonText);
            if (parsed.name !== 'dialogue' || !Array.isArray(parsed.data)) {
                throw new Error("TOON output did not contain 'dialogue' data.");
            }
            return {
                data: parsed.data,
                error: null,
            };
        } catch (parseError) {
            console.error("Error parsing TOON from Gemini (generateDialogue):", parseError, "--- Original text:", toonText);
            return { data: null, error: "The AI returned an invalid response format. Please try again." };
        }
    } catch (apiError) {
        console.error("Error generating dialogue from Gemini API:", apiError);
        return {
            data: null,
            error: "Sorry, I couldn't generate a dialogue right now. Please try a different topic.",
        };
    }
};

/**
 * Gets a conversational response from the chatbot.
 */
export const getChatbotResponse = async (history: Content[], context: string) => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: history,
            config: {
                systemInstruction: `You are an AI assistant for TechEnglish Pro. Your goal is to help software developers practice and learn English. You can answer questions about grammar, vocabulary, technical concepts, or just have a casual conversation. Keep your answers concise and friendly. Respond mainly in Spanish, but use English examples where appropriate, unless the user is writing to you in English, in which case you should respond in English.
                
Current user context: ${context}`,
            },
        });
        return { data: response.text, error: null };
    } catch (error) {
        console.error("Error getting chatbot response:", error);
        return { data: null, error: "Sorry, I'm having trouble connecting right now. Please try again in a moment." };
    }
};

/**
 * Gets feedback on a role-playing conversation.
 */
export const getRolePlayFeedback = async (transcript: string, scenario: string) => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro', // Use a more powerful model for nuanced feedback
            contents: `You are an English language coach. A student has completed a role-playing exercise. Your task is to provide constructive feedback in Spanish.

**Scenario:** "${scenario}"

**Transcript:**
${transcript}

Analyze the **user's** performance in the conversation. Provide structured feedback on the following points:
1.  **Language Use:** Comment on their grammar, vocabulary choice, and appropriateness for the professional context.
2.  **Strategic Communication:** How effectively did they achieve their goal in the role-play? (e.g., were they persuasive, clear, polite, firm?).
3.  **Overall Fluency & Confidence:** Comment on their confidence, pacing, and the natural flow of their speech.

Conclude with a single, actionable tip for improvement. Keep the feedback encouraging and supportive.`,
        });
        return { data: response.text, error: null };
    } catch (error) {
        console.error("Error getting role play feedback:", error);
        return { data: null, error: "Sorry, I couldn't generate feedback for your session. Please try again." };
    }
};

/**
 * Gets UI/UX improvement suggestions for a specific HTML element.
 */
export const getSuggestionsForElement = async (selector: string, html: string) => {
    try {
        const schema = {
            type: Type.OBJECT,
            properties: {
                relatedFeatures: {
                    type: Type.ARRAY,
                    description: 'Suggestions for new features directly related to this element.',
                    items: { type: Type.STRING }
                },
                behaviorInteractivity: {
                    type: Type.ARRAY,
                    description: 'Suggestions for improving the element\'s behavior, animations, and user interactions.',
                    items: { type: Type.STRING }
                },
                uiStructural: {
                    type: Type.ARRAY,
                    description: 'Suggestions for improving the element\'s visual appearance, layout, accessibility, or HTML structure.',
                    items: { type: Type.STRING }
                }
            },
            required: ['relatedFeatures', 'behaviorInteractivity', 'uiStructural']
        };

        const prompt = `You are a world-class UI/UX design and frontend engineering expert. A user has selected a specific HTML element on their web page for analysis.
The element is identified by the CSS selector: "${selector}"
The outer HTML of the element is:
\`\`\`html
${html}
\`\`\`

Your task is to provide targeted, actionable suggestions for improving THIS SPECIFIC ELEMENT ONLY.
Do NOT suggest general application features. All suggestions must be strictly related to the provided element.

Provide suggestions in three categories:
1.  Related Features: Ideas for new functionalities that could be added to this element or are directly triggered by it. (e.g., for a 'copy' button, suggest a 'copy with formatting' option).
2.  Behavior/Interactivity: Improvements to how the user interacts with the element. (e.g., for a button, suggest adding a subtle animation on click, or a tooltip on hover).
3.  UI/Structural Improvements: Changes to the element's visual design, layout, accessibility (ARIA attributes), or HTML structure. (e.g., for a list item, suggest increasing padding, or for an icon, suggest adding an aria-label).

Return your response as a JSON object adhering to the provided schema.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: schema,
            },
        });

        const jsonText = response.text.trim();
        try {
            const parsed = JSON.parse(jsonText) as AISuggestions;
            return { data: parsed, error: null };
        } catch (parseError) {
            console.error("Error parsing JSON from Gemini (getSuggestionsForElement):", parseError, "--- Original text:", jsonText);
            return { data: null, error: "The AI returned an invalid response format. Please try again." };
        }
    } catch (apiError) {
        console.error("Error getting element suggestions from Gemini API:", apiError);
        return {
            data: null,
            error: "Sorry, I couldn't generate suggestions for that element. Please try a different one.",
        };
    }
};

/**
 * Generates a vocabulary quiz.
 */
export const generateVocabularyQuiz = async (vocabulary: {item: string, explanation: string}[], lessonContext: string) => {
    try {
        const vocabList = vocabulary.map(v => v.item).join(', ');
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `You are an expert English teacher creating a vocabulary quiz.
Lesson Context: "${lessonContext}"
Vocabulary List: "${vocabList}"

Generate a 5-question fill-in-the-blanks quiz based on the provided vocabulary.
For each question:
1. Create a new, unique sentence that uses one of the vocabulary words in a context relevant to technology or business.
2. Replace the vocabulary word in the sentence with the placeholder "__BLANK__".
3. Provide 4 options: the correct answer and 3 plausible distractors from the vocabulary list. The options should be shuffled.
4. Specify the correct answer.

For the 'options' field, provide the 4 options as a single comma-separated string (e.g., "option1,option2,option3,option4").
Return the result in the TOON format.
Example: quiz(sentence, options, answer): ["The system is in the __BLANK__ state.", "loading,error,success,idle", "loading"]`,
        });

        const toonText = response.text.trim();
        try {
            const parsed = parseToon(toonText);
             if (parsed.name !== 'quiz' || !Array.isArray(parsed.data)) {
                throw new Error("TOON output did not contain 'quiz' data.");
            }
            // Process the data to convert the options string back to an array
            const quizData = parsed.data.map((item: any) => ({
                ...item,
                options: item.options ? item.options.split(',') : []
            }));

            return {
                data: quizData as VocabularyQuizItem[],
                error: null,
            };
        } catch (parseError) {
             console.error("Error parsing TOON from Gemini (generateVocabularyQuiz):", parseError, "--- Original text:", toonText);
            return { data: null, error: "The AI returned an invalid response format. Please try again." };
        }
    } catch (apiError) {
        console.error("Error generating vocabulary quiz from Gemini API:", apiError);
        return {
            data: null,
            error: "Sorry, I couldn't create a practice quiz right now. Please try again in a moment.",
        };
    }
};