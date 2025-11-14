import { Module } from '../../../types';
import { lesson01 } from './lesson01-giving-feedback';
import { lesson02 } from './lesson02-agreeing-disagreeing';
import { lesson03 } from './lesson03-open-source-contribution';
import { lesson04 } from './lesson04-constructive-feedback';
import { lesson05 } from './lesson05-remote-workflows';
import { lesson06 } from './lesson06-intro-product-ux';
import { lesson07 } from './lesson07-ux-feedback-reporting';
import { lesson08 } from './lesson08-technical-debates';
import { lesson09 } from './lesson09-customer-support';
import { lesson10 } from './lesson10-advanced-debates';

export const module08: Module = {
  title: "Feedback & Collaboration",
  objective: "Dar feedback constructivo y manejar revisiones.",
  lessons: [
    lesson01,
    lesson02,
    lesson03,
    lesson04,
    lesson05,
    lesson06,
    lesson07,
    lesson08,
    lesson09,
    lesson10,
  ],
};