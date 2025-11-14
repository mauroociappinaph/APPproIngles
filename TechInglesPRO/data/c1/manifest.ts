import { Level } from '../../types';

export const levelC1Manifest: Level = {
  level: "C1",
  name: "Advanced Professional",
  color: "#A78BFA",
  modules: [
     {
      title: "Technical Leadership",
      objective: "Liderar equipos y proyectos internacionales.",
      lessons: [
          { title: "Managing Teams", path: "c1/module13-technical-leadership/lesson01-managing-teams" },
          { title: "Diplomatic Communication", path: "c1/module13-technical-leadership/lesson02-diplomatic-communication" },
          { title: "Coaching & Motivating Technical Teams", path: "c1/module13-technical-leadership/lesson03-coaching-motivating" },
          { title: "DevOps Culture & Incident Management", path: "c1/module13-technical-leadership/lesson04-devops-incident-management" },
          { title: "Strategic Hypotheticals & Decision Analysis", path: "c1/module13-technical-leadership/lesson05-strategic-hypotheticals" },
          { title: "Advanced Argumentation & Emphasis", path: "c1/module13-technical-leadership/lesson06-advanced-argumentation" },
      ] as any,
    },
    {
      title: "Tech Ecosystem & Trends",
      objective: "Discutir sobre IA, cloud y DevOps con precisión.",
      lessons: [
          { title: "DevOps & Cloud", path: "c1/module14-tech-ecosystem-trends/lesson01-devops-cloud" },
          { title: "AI & Data", path: "c1/module14-tech-ecosystem-trends/lesson02-ai-data" },
          { title: "Writing Technical Papers & Formal Proposals", path: "c1/module14-tech-ecosystem-trends/lesson03-writing-technical-papers" },
      ] as any,
    },
  ],
};
