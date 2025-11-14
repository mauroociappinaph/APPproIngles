import { Module } from '../../../types';
import { lesson01 } from './lesson01-british-vs-american';
import { lesson02 } from './lesson02-mastering-register';
import { lesson03 } from './lesson03-real-talk';

export const module21: Module = {
  title: "Cross-Cultural Communication",
  objective: "Master the nuances of global English, from regional dialects and formality registers to developer slang and humor.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
  ],
};