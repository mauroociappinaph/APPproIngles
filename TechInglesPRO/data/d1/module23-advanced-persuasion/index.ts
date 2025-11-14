import { Module } from '../../../types';
import { lesson01 } from './lesson01-building-a-business-case';
import { lesson02 } from './lesson02-mediating-high-stakes-conflicts';
import { lesson03 } from './lesson03-tech-sales-demos';
import { lesson04 } from './lesson04-advanced-ux-research';
import { lesson05 } from './lesson05-neuroscience-ux-ai';

export const module23: Module = {
  title: "Advanced Negotiation & Persuasion",
  objective: "Master the art of building compelling arguments for technical initiatives and resolving high-level disagreements.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
    lesson04,
    lesson05,
  ],
};