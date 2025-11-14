import { Lesson } from '../../../../types';

export const lesson02: Lesson = {
    title: "Sports Analytics & Human Performance",
    grammar: {
        title: "Data Reporting & Comparative Analysis",
        explanation: "Use comparative adjectives ('faster', 'more accurate') and data-focused language to analyze and report on performance metrics.",
        examples: [
            "The data shows the athlete's performance **is improving**.",
            "This training regimen is **more effective** than the previous one.",
            "We have seen a **10% improvement** in reaction time."
        ],
        commonMistakes: [
            {
                incorrect: "The data show the performance is improving.",
                correct: "The data shows the athlete's performance is improving.",
                explanation: "In modern technical and business English, 'data' is most commonly treated as a singular, uncountable noun, so it takes a singular verb ('shows')."
            },
            {
                incorrect: "This regimen is more good than the previous one.",
                correct: "This training regimen is better / more effective than the previous one.",
                explanation: "'Good' is an irregular adjective; its comparative form is 'better'. Using a more specific and formal adjective like 'effective' is also a stronger choice in a technical context."
            }
        ]
    },
    vocabulary: [
        { item: "metric", explanation: "A standard of measurement.", example: "We are tracking several performance metrics for each athlete." },
        { item: "sensor", explanation: "A device that detects and responds to some type of input from the physical environment.", example: "The wearable sensor tracks the player's heart rate." },
        { item: "performance", explanation: "The action or process of carrying out or accomplishing an action, task, or function.", example: "We are using data to optimize player performance." },
        { item: "analytics", explanation: "The systematic computational analysis of data or statistics.", example: "Sports analytics has revolutionized how teams prepare for games." },
        { item: "dashboard", explanation: "A graphical user interface which provides at-a-glance views of key performance indicators.", example: "The coach can view all the player metrics on a central dashboard." },
        { item: "improvement", explanation: "The act of making something better.", example: "The goal is continuous improvement of the team's performance." }
    ],
    scenario: "You are a data analyst for a professional sports team. Present a performance dashboard to the coaching staff, highlighting key metrics and suggesting data-driven improvements.",
    speaking: "Role-play: You are a sport-tech coach. Simulate a session with an athlete, explaining their performance data. 'The sensor data from your last session shows your average speed was 5% higher. This is a great improvement. Let's focus on improving your acceleration metric next.'",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [],
    compoundWords: [
        { item: "wearable technology", explanation: "Electronic devices that can be worn as accessories, embedded in clothing, or implanted in the user's body.", example: "Wearable technology allows us to track athlete performance 24/7." },
        { item: "data-driven", explanation: "Determined by or dependent on the collection or analysis of data.", example: "We make data-driven decisions about our training programs." }
    ],
    didYouKnow: "Many professional sports teams now use GPS sensors (often worn in a vest under the jersey) to track player movements during games and training. This provides a huge amount of data on things like distance covered, top speed, and acceleration, allowing for highly detailed performance analysis.",
    readingActivity: {
        title: "Reading: Athlete Performance Report",
        text: "**Player**: Alex Johnson\n**Period**: Week 1 vs. Week 4\n\n**Analysis**: The data from the wearable sensors shows a significant improvement in key performance metrics over the last month.\n\n- **Top Speed**: The player's top speed is now 5% **higher** than it was in Week 1.\n- **Recovery Time**: Heart rate recovery time is 15% **faster**, indicating better cardiovascular fitness.\n- **Total Distance**: Total distance covered per session **is increasing** steadily.\n\nThe new training regimen is demonstrably **more effective** than the previous one. The data-driven approach is working.",
        comprehensionQuestions: [
            { question: "What does a faster recovery time indicate?", answer: "Better cardiovascular fitness." },
            { question: "What is the overall conclusion of the report?", answer: "That the new training regimen is more effective and the data-driven approach is working." }
        ]
    }
};