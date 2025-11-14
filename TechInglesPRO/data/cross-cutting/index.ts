import { Level } from '../../types';
import { module01 } from './module01-core-it-numeracy';
import { module02 } from './module02-professional-communication';
import { module03 } from './module03-it-pronunciation-prosody';
import { module04 } from './module04-intercultural-communication';
import { module05 } from './module05-foundational-pronunciation';
import { module06 } from './module06-essential-phrases';
import { module07 } from './module07-slang-and-jargon';

export const crossCuttingSkills: Level = {
  level: "Skills",
  name: "Cross-Cutting Skills",
  color: "#9CA3AF", // A neutral gray color
  modules: [
    module06, // Essential Phrases (Most foundational)
    module05, // Foundational Pronunciation (Core sounds)
    module03, // IT Pronunciation & Prosody (Applied pronunciation)
    module01, // Core IT Numeracy (Essential numbers/dates)
    module02, // Professional Communication (Jargon, False Friends)
    module04, // Intercultural Communication (Advanced soft skills)
    module07, // Slang & Jargon
  ],
};