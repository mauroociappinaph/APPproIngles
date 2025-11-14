import { Module } from '../../../types';
import { lesson01 } from './lesson01-managing-teams';
import { lesson02 } from './lesson02-diplomatic-communication';
import { lesson03 } from './lesson03-coaching-motivating';
import { lesson04 } from './lesson04-devops-incident-management';
import { lesson05 } from './lesson05-strategic-hypotheticals';
import { lesson06 } from './lesson06-advanced-argumentation';

export const module13: Module = {
  title: "Technical Leadership",
  objective: "Liderar equipos y proyectos internacionales.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
    lesson04,
    lesson05,
    lesson06,
  ],
};