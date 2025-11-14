import { Module } from '../../../types';
import { lesson01 } from './lesson01-communication-breakdown';
import { lesson02 } from './lesson02-high-vs-low-context';
import { lesson03 } from './lesson03-practical-intercultural-scenarios';

export const module04: Module = {
  title: "Intercultural Communication",
  objective: "Develop soft skills for navigating communication in diverse, global tech teams.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
  ],
};