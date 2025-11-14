import { Lesson } from '../../../../types';

export const lesson05: Lesson = {
    title: "Debating Responsible Innovation",
    grammar: {
        title: "Value Expressions & Defending a Position",
        explanation: "To debate ethics, use language that expresses values and defends a position logically. This involves modals of obligation and phrases that weigh competing values.\n\n- **Value Statements**: 'It is our ethical **responsibility** to...'\n- **Weighing Options**: 'While innovation is important, we **must prioritize** sustainability.'\n- **Defending a Policy**: 'Our policy **is based on the principle of** minimizing harm.'",
        examples: [
            "We **have an obligation to** consider the long-term risks of this innovation.",
            "From a **sustainability standpoint**, the current model is indefensible.",
            "The long-term **risk** of inaction **outweighs** the short-term cost of this policy."
        ],
        commonMistakes: [
            {
                incorrect: "We have obligation to consider the risks.",
                correct: "We have an obligation to consider the risks.",
                explanation: "'Obligation' is a countable noun, so it requires an article like 'an' when used in the singular."
            },
            {
                incorrect: "The risk outweighs against the cost.",
                correct: "The risk outweighs the cost.",
                explanation: "The verb 'outweighs' does not need a preposition. It directly takes an object (e.g., 'outweighs the cost')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "We have ___ obligation to consider the long-term risks of this innovation.",
            options: ["a", "an", "the"],
            answer: "an"
        }
    },
    vocabulary: [
        { item: "ethic", explanation: "A moral principle that governs a person's behavior or the conducting of an activity.", example: "The core ethic of our company is 'do no harm'." },
        { item: "responsible", explanation: "Having an obligation to do something, or having control over or care for someone, as part of one's job or role.", example: "We are responsible for the impact of our technology." },
        { item: "risk", explanation: "(Recycled) The possibility of something bad happening.", example: "The environmental risk of this project is too high." },
        { item: "policy", explanation: "A course or principle of action adopted or proposed by a government, party, business, or individual.", example: "We are developing a new policy on responsible AI." },
        { item: "sustainability", explanation: "(Recycled) The ability to be maintained at a certain rate or level, often in relation to the environment.", example: "Sustainability is a key driver of our innovation." },
        { item: "innovation", explanation: "(Recycled) A new method, idea, or product.", example: "Innovation must be guided by strong ethical principles." }
    ],
    scenario: "You are on an ethics panel at an AI and sustainability conference. The topic is: 'Should all major tech innovations require an independent ethical review before launch?'. Prepare your opening statement, either for or against the proposition.",
    speaking: "Role-play: Defend your company's new sustainability policy to a skeptical journalist. 'While our new policy involves a significant upfront investment, it is our ethical responsibility. From a long-term sustainability standpoint, the risk of continuing with our old methods is far greater.'",
    speakingPracticeMode: 'conversation',
    phrasalVerbs: [
        { item: "weigh up", explanation: "(Recycled) To consider the pros and cons of something before making a decision.", example: "We need to weigh up the benefits of the innovation against the potential risks." },
    ],
    compoundWords: [
        { item: "policy statement", explanation: "(Recycled) A formal document outlining an organization's stance on an issue.", example: "The company released a policy statement on ethical innovation." },
        { item: "risk assessment", explanation: "The process of identifying potential hazards and analyzing what could happen if a hazard occurs.", example: "A full risk assessment must be conducted." }
    ],
    didYouKnow: "The 'Precautionary Principle' is a key concept in debates about innovation and ethics. It states that if an action or policy has a suspected risk of causing harm to the public or to the environment, in the absence of scientific consensus that the action or policy is not harmful, the burden of proof that it is not harmful falls on those taking the action.",
    readingActivity: {
        title: "Reading: An Ethics Panel Debate",
        text: "Moderator: 'So, should we regulate AI innovation more strictly?'\n\nSpeaker A: 'Absolutely. We **have an obligation to** protect the public. The risk of unintended consequences is too high. **From a safety standpoint**, we must prioritize caution over speed.'\n\nSpeaker B: 'I disagree. While I agree that safety is important, over-regulation stifles innovation. The long-term **risk of inaction**—of not solving major problems like climate change with AI—**outweighs** the risk of moving too fast. Our policy **is based on the principle of** encouraging responsible experimentation, not stopping it.'",
        comprehensionQuestions: [
            { question: "What is Speaker A's main argument?", answer: "That we have an obligation to protect the public and should prioritize caution over speed." },
            { question: "How does Speaker B counter this argument?", answer: "By arguing that the risk of inaction (not solving big problems) is greater than the risk of moving too fast." }
        ]
    }
};