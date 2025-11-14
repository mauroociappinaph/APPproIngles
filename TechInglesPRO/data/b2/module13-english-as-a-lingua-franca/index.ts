import { Module } from '../../../types';
import { lesson01 } from './lesson01-simplification-clarity';
import { lesson02 } from './lesson02-repairing-misunderstandings';
import { lesson03 } from './lesson03-checking-understanding';
import { lesson04 } from './lesson04-multicultural-team-dynamics';

export const module13: Module = {
  title: "English as a Lingua Franca (ELF)",
  objective: "Develop strategies for clear and effective communication in international teams where English is the common language for speakers of diverse backgrounds.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
    lesson04,
  ],
};
