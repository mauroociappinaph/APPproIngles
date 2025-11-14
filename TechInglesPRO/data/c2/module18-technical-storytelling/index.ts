import { Module } from '../../../types';
import { lesson01 } from './lesson01-telling-story-of-project';
import { lesson02 } from './lesson02-simplifying-complex-ideas';
import { lesson03 } from './lesson03-data-storytelling';

export const module18: Module = {
  title: "Technical Storytelling",
  objective: "Explicar conceptos técnicos complejos de forma narrativa y atractiva para audiencias mixtas (no técnicas o ejecutivas).",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
  ],
};