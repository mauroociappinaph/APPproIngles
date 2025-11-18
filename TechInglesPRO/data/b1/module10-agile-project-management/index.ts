import { Module } from "../../../types"
import { lesson01 } from "./lesson01-agile-methods-scrum-kanban"
import { lesson02 } from "./lesson02-agile-planning"
import { lesson03 } from "./lesson03-product-discovery"
import { lesson04 } from "./lesson04-advanced-future-perfect-continuous"

export const module10: Module = {
  title: "Agile Project Management",
  objective:
    "Gestionar proyectos tech con métodos ágiles internacionales, participando en ceremonias de Scrum y gestionando tableros Kanban.",
  lessons: [lesson01, lesson02, lesson03, lesson04],
}
