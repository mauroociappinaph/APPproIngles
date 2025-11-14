import { Module } from '../../../types';
import { lesson01 } from './lesson01-daily-routine';
import { lesson02 } from './lesson02-tools-of-trade';
import { lesson03 } from './lesson03-following-instructions';
import { lesson04 } from './lesson04-navigating-applications';
import { lesson05 } from './lesson05-current-actions';
import { lesson06 } from './lesson06-routines-and-reporting';
import { lesson07 } from './lesson07-basic-documentation';
import { lesson08 } from './lesson08-describing-tech-setup';

export const module02: Module = {
  title: "Everyday Work Life",
  objective: "Describir rutinas y tareas laborales cotidianas.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
    lesson04,
    lesson05,
    lesson06,
    lesson07,
    lesson08,
  ],
};