import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Green Tech & Sustainability",
    grammar: {
        title: "Reporting Change & Advocating for Action",
        explanation: "To advocate for Green Tech, use language that reports positive change and persuades stakeholders to act. Combine data-driven statements with persuasive modals.\n\n- **Reporting Change**: 'Our new process **has reduced** carbon emissions by 20%.'\n- **Advocating**: 'By investing in this green tech, we **can create** a more sustainable future.'\n- **Call to Action**: 'We **must** transition to a circular economy.'",
        examples: [
            "The data **demonstrates a clear reduction** in our carbon footprint.",
            "We **should prioritize** investments in renewable energy.",
            "This initiative **will not only** benefit the climate, **but also** improve our brand reputation."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "We ___ prioritize investments in renewable energy.",
            options: ["can to", "should", "must to"],
            answer: "should"
        }
    },
    vocabulary: [
        { item: "green tech", explanation: "Technology whose use is intended to mitigate or reverse the effects of human activity on the environment.", example: "Our startup is focused on developing new green tech solutions." },
        { item: "sustainability", explanation: "(Recycled) The ability to meet the needs of the present without compromising the ability of future generations to meet their own needs.", example: "Sustainability is at the core of our business strategy." },
        { item: "climate", explanation: "The long-term weather patterns in an area.", example: "Climate change is the biggest challenge of our time." },
        { item: "carbon footprint", explanation: "The total amount of greenhouse gases produced to directly and indirectly support human activities.", example: "We are working to reduce our company's carbon footprint." },
        { item: "renewable energy", explanation: "Energy from a source that is not depleted when used, such as wind or solar power.", example: "Our data centers are powered by 100% renewable energy." },
        { item: "windmill", explanation: "A structure that converts wind power into rotational energy by means of vanes called sails or blades.", example: "A modern windmill is used to generate electricity." },
        { item: "circular economy", explanation: "An economic system aimed at eliminating waste and the continual use of resources.", example: "The goal of a circular economy is to move away from the 'take-make-dispose' model." },
        { item: "carbon neutrality", explanation: "Achieving net-zero carbon dioxide emissions by balancing carbon emissions with carbon removal.", example: "Our company has pledged to achieve carbon neutrality by 2030." },
        { item: "ecological footprint", explanation: "The impact of a person or community on the environment, expressed as the amount of land required to sustain their use of natural resources.", example: "This technology helps consumers reduce their ecological footprint." },
    ],
    scenario: "You are the founder of a Green Tech startup. Prepare a 3-minute pitch for a group of impact investors, arguing why your technology is both profitable and essential for a sustainable future.",
    speaking: "Prepare a short speech for an internal 'Green Campaign' to convince your colleagues to adopt more sustainable practices in the workplace, like reducing energy consumption and waste.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "cut down on", explanation: "To reduce the amount of something.", example: "We need to cut down on our paper usage in the office." },
        { item: "phase out", explanation: "(Recycled) To gradually stop using something.", example: "We plan to phase out all single-use plastics by next year." }
    ],
    compoundWords: [
        { item: "impact investing", explanation: "Investing in companies with the intention to generate a beneficial social or environmental impact alongside a financial return.", example: "We are seeking funding from impact investing firms." },
        { item: "greenwashing", explanation: "The process of conveying a false impression or providing misleading information about how a company's products are more environmentally sound.", example: "Our report must be backed by real data to avoid any accusations of greenwashing." }
    ],
    didYouKnow: "A 'carbon footprint' is a powerful metaphor. The idea is to visualize the 'weight' of your impact on the planet, just like a footprint left in the sand. This makes an abstract concept like CO2 emissions more tangible and personal.",
};
