import { Module } from '../../../types';
import { lesson01 } from './lesson01-working-on-project';
import { lesson02 } from './lesson02-team-communication';
import { lesson03 } from './lesson03-team-collaboration';
import { lesson04 } from './lesson04-talking-about-past-experiences';

export const module04: Module = {
  title: "Projects & Collaboration",
  objective: "Colaborar en proyectos, describir responsabilidades y hablar de la experiencia pasada.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
    lesson04,
  ],
};
