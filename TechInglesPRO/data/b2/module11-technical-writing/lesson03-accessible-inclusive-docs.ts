import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Accessible & Inclusive Documentation",
    grammar: {
        title: "Giving Advice & Describing Features",
        explanation: "When writing about accessibility, use clear language to describe features and modals like 'should' to give advice or state best practices.\n\n- **Describing Features**: 'This feature **provides** a high-contrast mode.'\n- **Giving Advice**: 'Images **should have** descriptive alt text.' / '**It is important to** use clear headings.'",
        examples: [
            "You **should** use semantic HTML for better screen reader support.",
            "The application **offers** keyboard navigation for all interactive elements.",
            "**It is a best practice to** ensure color contrast meets WCAG guidelines."
        ],
        commonMistakes: [
            {
                incorrect: "You must to use semantic HTML.",
                correct: "You should use semantic HTML.",
                explanation: "'Must' implies a strict obligation, which can sound too strong. 'Should' is the standard modal for giving strong advice or recommending a best practice. Also, remember to use the base verb without 'to' after a modal."
            },
            {
                incorrect: "The application has keyboard navigation.",
                correct: "The application offers keyboard navigation.",
                explanation: "While 'has' is not wrong, using a more descriptive verb like 'offers' or 'provides' sounds more professional when describing the features of a product in documentation."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Images ___ have descriptive alt text.",
            options: ["must", "can", "should"],
            answer: "should"
        }
    },
    vocabulary: [
        { item: "accessible", explanation: "Able to be reached, entered, or used by people who have a disability.", example: "Our goal is to make our website fully accessible." },
        { item: "inclusive", explanation: "Including a wide variety of people, tastes, or ideas.", example: "Using gender-neutral language makes your documentation more inclusive." },
        { item: "WCAG (Web Content Accessibility Guidelines)", explanation: "An international standard for web accessibility.", example: "Our design system follows WCAG 2.1 AA standards." },
        { item: "adaptation", explanation: "The process of changing to suit different conditions.", example: "The UI requires adaptation for screen readers." },
        { item: "persona", explanation: "(Recycled) A fictional character representing a user type. Here, it can include personas with disabilities.", example: "We created a persona for a user with low vision." },
        { item: "screen reader", explanation: "A software application that enables people with severe visual impairments to use a computer.", example: "Without proper alt text, the screen reader cannot describe the image." },
        { item: "alt text (alternative text)", explanation: "A word or phrase that can be inserted as an attribute in an HTML document to tell website visitors the nature or contents of an image.", example: "The alt text for the company logo should be 'The company's logo'." },
    ],
    scenario: "You are reviewing the documentation for a new UI component. Use an accessibility checklist to identify potential issues and write a review with constructive advice for the author.",
    speaking: "Role-play: Explain to a junior designer why their color choice for a button is not accessible. 'I noticed the color contrast between the button text and background is a bit low. According to WCAG guidelines, it should have a higher ratio to be readable for people with low vision. We should choose a darker color for the text.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "color contrast", explanation: "The difference in light between font (or graphics) and its background.", example: "Good color contrast is essential for readability." },
        { item: "keyboard navigation", explanation: "The ability to navigate through a user interface using only a keyboard.", example: "All interactive elements must be accessible via keyboard navigation." }
    ],
    didYouKnow: "Making your product accessible not only helps people with disabilities but also improves the experience for everyone. For example, high-contrast text is easier for everyone to read in bright sunlight, and clear captions on videos help people in noisy environments.",
    listeningActivity: {
        title: "Listening: Accessibility Podcast",
        audioSrc: "https://storage.googleapis.com/aistudio-public/prompts/media/tech-english-pro/b2_m11_l03_listening.mp3",
        transcript: "So, a common mistake is forgetting alt text for images. It's a simple thing, but it makes a huge difference. Without it, a screen reader user has no idea what the image is. It's like having a blank space on the page. The WCAG guidelines are very clear on this. Every image should have descriptive alt text.",
        comprehensionQuestions: [
            { question: "What is the common mistake the speaker mentions?", answer: "Forgetting to add alt text to images." },
            { question: "What is the consequence of this mistake for a screen reader user?", answer: "They have no idea what the image is." }
        ]
    },
    readingActivity: {
        title: "Reading: Accessibility Review",
        text: "**Website Accessibility Audit Summary**\n\nThis report outlines the findings of our accessibility review.\n\n**Positive Findings**:\nThe application **provides** excellent keyboard navigation. It also **offers** a high-contrast mode for users with low vision.\n\n**Areas for Improvement**:\n1.  **Alt Text**: Many images on the site are missing descriptive alt text. All images **should have** alt text so that screen readers can describe them.\n2.  **Color Contrast**: The color contrast on the main call-to-action buttons is too low. **It is important to** increase the contrast ratio to meet WCAG AA standards.",
        comprehensionQuestions: [
            { question: "What is one positive finding from the audit?", answer: "The application provides excellent keyboard navigation and offers a high-contrast mode." },
            { question: "What is the recommendation for the images on the site?", answer: "All images should have descriptive alt text." }
        ]
    }
};