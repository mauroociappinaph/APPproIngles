import { Module } from '../../../types';
import { lesson01 } from './lesson01-code-structure';
import { lesson02 } from './lesson02-presenting-work';
import { lesson03 } from './lesson03-cause-effect';
import { lesson04 } from './lesson04-state-management-api-flow';
import { lesson05 } from './lesson05-legacy-deprecation';
import { lesson06 } from './lesson06-sdlc';
import { lesson07 } from './lesson07-narrating-experiences';

export const module07: Module = {
  title: "Explaining Your Code",
  objective: "Justificar decisiones técnicas y detallar implementaciones.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
    lesson04,
    lesson05,
    lesson06,
    lesson07,
  ],
};