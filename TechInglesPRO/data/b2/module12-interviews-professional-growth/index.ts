import { Module } from "../../../types"
import { lesson01 } from "./lesson01-describing-experience"
import { lesson02 } from "./lesson02-professional-profiles-emails"
import { lesson03 } from "./lesson03-global-tech-networking"
import { lesson04 } from "./lesson04-technical-presentations"
import { lesson05 } from "./lesson05-advanced-technical-synonyms"

export const module12: Module = {
  title: "Interviews & Professional Growth",
  objective:
    "Dominar la comunicación en entrevistas técnicas y vocabulario avanzado.",
  lessons: [lesson01, lesson02, lesson03, lesson04, lesson05],
}
