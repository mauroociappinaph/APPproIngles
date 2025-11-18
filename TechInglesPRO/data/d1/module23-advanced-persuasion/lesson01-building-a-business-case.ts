import { Lesson } from '../../../types';

export const lesson01: Lesson = {
    title: "Building a Business Case",
    grammar: {
        title: "Persuasive Rhetorical Structures",
        explanation: "When building a business case, structure your argument to be compelling and logical. Use rhetorical devices to frame your proposal effectively.\n\n- **Problem-Agitate-Solve**: 'We are currently facing [Problem]. This leads to [Agitation/Negative Impact]. Our proposed solution will [Solve the problem].'\n- **Opportunity Framing**: 'While our current system is stable, there is a significant opportunity to [New Benefit] if we invest in [Initiative].'\n- **Data-Driven Argument**: 'The data shows a 25% increase in user churn on this page. By investing in a redesign, we project a 15% improvement in retention.'",
        examples: [
            "We currently have a **bottleneck** in our CI/CD pipeline, which **delays our time-to-market**. By investing in parallel processing, we can **cut deployment times by 50%**.",
            "There is an **opportunity** to capture a new market segment by **integrating** AI-powered features.",
            "Our **analysis indicates** that a failure to upgrade our legacy systems presents a **quantifiable security risk**."
        ],
        commonMistakes: [
            {
                incorrect: "The data shows a 25% of increase in user churn.",
                correct: "The data shows a 25% increase in user churn.",
                explanation: "When a percentage is used as an adjective to describe a noun ('increase'), you don't need 'of'."
            },
            {
                incorrect: "Our analysis indicates a failure to upgrade our systems is presenting a risk.",
                correct: "Our analysis indicates that a failure to upgrade our legacy systems presents a quantifiable security risk.",
                explanation: "For formal arguments, it's better to use a 'that' clause for clarity and to use more precise, formal vocabulary ('presents a quantifiable security risk' is stronger than 'is presenting a risk')."
            }
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "There is an ___ to capture a new market segment by integrating AI-powered features.",
            options: ["opportunity", "problem", "bottleneck"],
            answer: "opportunity"
        }
    },
    vocabulary: [
        { item: "justification", explanation: "A good reason or explanation for something.", example: "What is the business justification for this project?" },
        { item: "urge", explanation: "(Verb) To strongly advise or try to persuade someone to do something (instar, urgir).", example: "I would urge the board to approve this investment, as the opportunity cost of inaction is too high.", pronunciation: "/ɜːrdʒ/" },
        { item: "cost-benefit analysis", explanation: "A process of weighing the total expected costs against the total expected benefits of one or more actions.", example: "We conducted a cost-benefit analysis before proposing the migration." },
        { item: "opportunity cost", explanation: "The loss of potential gain from other alternatives when one alternative is chosen.", example: "The opportunity cost of not doing this project is that our competitors might get ahead." },
        { item: "projection", explanation: "An estimate or forecast of a future situation based on a study of present trends.", example: "Our financial projection shows a positive ROI within two years." },
        { item: "Could you repeat the projected ROI?", explanation: "Pide que repitan una cifra clave en un caso de negocio.", example: "Could you repeat the projected ROI? I want to make sure I have the correct number." },
        { item: "Could you spell 'justification'?", explanation: "Pide que deletreen un término formal de negocio.", example: "Could you spell 'justification'?" },
        { item: "What is 'opportunity cost'?", explanation: "Pide una aclaración de un concepto económico importante.", example: "I'm not familiar with the term 'opportunity cost'. What is it?" }
    ],
    scenario: "You want to convince your company to invest in a large-scale migration from a legacy framework to a modern one. Prepare a one-page business case outlining the problem, the proposed solution, and the expected ROI.",
    speaking: "The problem is clear: our legacy system is slow and expensive to maintain. The opportunity cost of inaction is significant. This investment, while large, has a projected ROI of 200% over three years.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "make a case for", explanation: "To argue in favor of something.", example: "I need to make a strong case for increasing our cloud budget." },
        { item: "win over", explanation: "(Recycled) To persuade someone to support you or your idea.", example: "His data-driven argument won over the executive board." }
    ],
    compoundWords: [
        { item: "value proposition", explanation: "(Recycled) A promise of value to be delivered.", example: "The core value proposition of this project is increased developer productivity." },
        { item: "competitive advantage", explanation: "A condition that puts a company in a favorable or superior business position.", example: "This new technology will give us a significant competitive advantage." }
    ],
    didYouKnow: "At Amazon, major decisions are made based on a 'Six Pager'—a six-page, narratively structured memo that lays out a business case in detail. Meetings often begin with 20-30 minutes of silent reading before any discussion. This practice forces clarity of thought and ensures everyone is fully informed."
};
