import { Module } from '../../../types';
import { lesson01 } from './lesson01-describing-problems';
import { lesson02 } from './lesson02-asking-for-help';
import { lesson03 } from './lesson03-qa-bug-reports';
import { lesson04 } from './lesson04-explaining-solutions';
import { lesson05 } from './lesson05-bug-management';
import { lesson06 } from './lesson06-fetching-data-states';


export const module05: Module = {
  title: "Debugging & Problem Solving",
  objective: "Reportar, explicar y resolver errores técnicos.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
    lesson04,
    lesson05,
    lesson06,
  ],
};