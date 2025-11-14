import { Module } from '../../../types';
import { lesson01 } from './lesson01-reporting-progress';
import { lesson02 } from './lesson02-reporting-discussions';
import { lesson03 } from './lesson03-hypotheticals-recommendations';
import { lesson04 } from './lesson04-future-perfect-passive';

export const module09: Module = {
  title: "Meetings & Presentations",
  objective: "Desenvolverse con fluidez en reuniones y presentaciones técnicas.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
    lesson04,
  ],
};
