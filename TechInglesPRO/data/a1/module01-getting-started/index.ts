import { Module } from '../../../types';
import { lesson01 } from './lesson01-greetings-introductions';
import { lesson02 } from './lesson02-personal-information';
import { lesson03 } from './lesson03-numbers-dates-schedules';
import { lesson04 } from './lesson04-asking-questions';
import { lesson05 } from './lesson05-learning-in-context';
import { lesson06 } from './lesson06-thinking-in-systems';

export const module01: Module = {
  title: "Getting Started",
  objective: "Presentarse, hablar del trabajo y usar estructuras básicas en contextos IT.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
    lesson04,
    lesson05,
    lesson06,
  ],
};
