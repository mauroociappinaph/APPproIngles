import { Lesson } from '../../../../types';

export const lesson02: Lesson = {
    title: "Mentoring Leaders (Train the Trainer)",
    grammar: {
        title: "Coaching Questions",
        explanation: "When mentoring other leaders, shift from giving answers to asking powerful, open-ended questions that encourage them to find their own solutions. This is the essence of coaching.\n\n- **Open-ended questions**: Use 'What', 'How', 'Why'. Avoid 'Do you...?' or 'Is it...?'.\n- **Focus on reflection**: 'What was your key takeaway from that situation?'\n- **Focus on options**: 'What are the possible paths forward?'\n- **Focus on action**: 'What is the first step you will take?'",
        examples: [
            "Instead of 'You should talk to your team member.', ask: '**What** do you think is the best way to approach this conversation?'",
            "Instead of 'The problem is X.', ask: '**How** do you see the situation?'",
            "**What** would a successful outcome look like to you in this case?"
        ],
        commonMistakes: [
            {
                incorrect: "Do you think the root cause is the deadline?",
                correct: "What do you think the root cause is?",
                explanation: "A 'yes/no' question like 'Do you think...?' is a closed question that limits the response. An open-ended question starting with 'What' encourages deeper reflection."
            },
            {
                incorrect: "Why you didn't talk to them sooner?",
                correct: "What prevented you from having the conversation sooner?",
                explanation: "'Why' questions can sometimes sound accusatory. Reframing it as 'What prevented you...?' is a more neutral and constructive way to explore the situation."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Which of these is the best example of an open-ended coaching question?",
            options: ["Is the project on schedule?", "Did you finish the task?", "What are the biggest challenges you're facing?"],
            answer: "What are the biggest challenges you're facing?"
        }
    },
    vocabulary: [
        { item: "mentoring", explanation: "(Recycled) Guiding a less experienced person. Here, it applies to mentoring other managers or tech leads.", example: "My role involves mentoring three new engineering managers." },
        { item: "empowerment", explanation: "Giving someone the authority or power to do something.", example: "Our goal is the empowerment of team leads to make their own decisions." },
        { item: "delegate", explanation: "(Recycled) To entrust a task or responsibility to another person.", example: "As a leader, you need to learn to delegate effectively." },
        { item: "autonomy", explanation: "The freedom to act independently.", example: "We want to foster a culture of autonomy and ownership." },
        { item: "Could you repeat that coaching question?", explanation: "Pide que repitan una pregunta de coaching para poder reflexionar sobre ella.", example: "That's a powerful question. Could you repeat it for me?" },
        { item: "Could you spell 'autonomy'?", explanation: "Pide que deletreen un concepto de liderazgo.", example: "Could you spell 'autonomy'?" },
        { item: "What is a 'growth mindset'?", explanation: "Pide la definición de un concepto de desarrollo personal/profesional.", example: "You mentioned a 'growth mindset'. What is that exactly?" }
    ],
    scenario: "A new tech lead comes to you for advice. Their team missed a deadline. Instead of giving them the solution, use coaching questions to help them analyze the situation and create a plan themselves.",
    speaking: "That sounds like a challenging situation. What have you tried so far? What do you think the root cause of the problem is? What are some potential next steps we could explore?",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "step back", explanation: "To temporarily stop being involved in an activity or situation in order to think about it.", example: "Sometimes you need to step back and let your team find the solution." },
        { item: "think through", explanation: "To consider the facts and consequences of something carefully.", example: "Let's think through the implications of this decision." }
    ],
    compoundWords: [
        { item: "growth mindset", explanation: "The belief that abilities can be developed through dedication and hard work.", example: "We try to encourage a growth mindset in all our leaders." },
        { item: "psychological safety", explanation: "A belief that one will not be punished or humiliated for speaking up with ideas, questions, concerns, or mistakes.", example: "Psychological safety is the foundation of a high-performing team." }
    ],
    didYouKnow: "There's a key difference between mentoring and coaching. A mentor shares their experience and gives advice ('Here's what I did in a similar situation'). A coach asks questions to help the person find their own answer ('What are the options you've considered?'). Effective leaders use both techniques.",
    readingActivity: {
        title: "Reading: A Coaching Dialogue",
        text: "New Lead: 'I'm really struggling. My team is not motivated, and we're falling behind.'\n\nMentor: 'That does sound tough. Tell me more. **How** do you see the situation?'\n\nNew Lead: 'I feel like I have to tell them exactly what to do for every task.'\n\nMentor: 'I see. And **what's** the impact of that on you and the team?'\n\nNew Lead: 'It's exhausting for me, and I think they feel micromanaged. There's no autonomy.'\n\nMentor: 'That's a great insight. **What** would a successful outcome look like to you in three months?'\n\nNew Lead: 'I want the team to take more ownership.'\n\nMentor: 'Excellent. **What's** the very first, small step you could take this week towards that goal?'",
        comprehensionQuestions: [
            { question: "Instead of giving a solution, what kind of question does the mentor first ask?", answer: "An open-ended question: 'How do you see the situation?'" },
            { question: "How does the mentor move the conversation from the problem to a solution?", answer: "By asking what a successful outcome would look like, and then asking about the first small step towards that goal." }
        ]
    }
};