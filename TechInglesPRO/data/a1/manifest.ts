import { Level } from "../../types"

export const levelA1Manifest: Level = {
  level: "A1",
  name: "Foundation / Beginner",
  color: "#6EE7B7",
  modules: [
    {
      title: "Getting Started",
      objective:
        "Presentarse, hablar del trabajo y usar estructuras básicas en contextos IT.",
      lessons: [
        {
          title: "Personal Introduction in IT",
          path: "a1/module01-getting-started/lesson01-greetings-introductions-standardized",
          difficulty: "Beginner",
        },
        {
          title: "Personal Information",
          path: "a1/module01-getting-started/lesson02-personal-information-standardized",
        },
        {
          title: "Numbers, Dates, and Schedules",
          path: "a1/module01-getting-started/lesson03-numbers-dates-schedules-standardized",
        },
        {
          title: "Asking Questions & Giving Short Answers",
          path: "a1/module01-getting-started/lesson04-asking-questions-standardized",
        },
        {
          title: "Learning in Context: How Your Brain Works",
          path: "a1/module01-getting-started/lesson05-learning-in-context-standardized",
        },
        {
          title: "Thinking in Systems: Top-Down & Bottom-Up",
          path: "a1/module01-getting-started/lesson06-thinking-in-systems-standardized",
        },
      ] as any,
    },
    {
      title: "Everyday Work Life",
      objective: "Describir rutinas y tareas laborales cotidianas.",
      lessons: [
        {
          title: "Daily Routine in Tech",
          path: "a1/module02-everyday-work-life/lesson01-daily-routine",
        },
        {
          title: "Tools of the Trade",
          path: "a1/module02-everyday-work-life/lesson02-tools-of-trade",
        },
        {
          title: "Following Instructions",
          path: "a1/module02-everyday-work-life/lesson03-following-instructions",
        },
        {
          title: "Navigating Applications & UI",
          path: "a1/module02-everyday-work-life/lesson04-navigating-applications",
        },
        {
          title: "Current Actions & Problems",
          path: "a1/module02-everyday-work-life/lesson05-current-actions",
        },
        {
          title: "IT Routines & Reporting",
          path: "a1/module02-everyday-work-life/lesson06-routines-and-reporting",
        },
        {
          title: "Basic Documentation & Notes",
          path: "a1/module02-everyday-work-life/lesson07-basic-documentation",
        },
        {
          title: "Describing Your Tech Setup",
          path: "a1/module02-everyday-work-life/lesson08-describing-tech-setup",
        },
      ] as any,
    },
    {
      title: "Work Environment",
      objective: "Hablar del entorno de trabajo y los equipos.",
      lessons: [
        {
          title: "Describing the Workplace",
          path: "a1/module03-work-environment/lesson01-describing-workplace",
        },
        {
          title: "Roles and Responsibilities",
          path: "a1/module03-work-environment/lesson02-roles-responsibilities",
        },
        {
          title: "Team Tasks & Responsibilities",
          path: "a1/module03-work-environment/lesson03-team-tasks",
        },
        {
          title: "Onboarding New Team Members",
          path: "a1/module03-work-environment/lesson04-onboarding",
        },
        {
          title: "Expressing Needs and Abilities",
          path: "a1/module03-work-environment/lesson05-needs-and-abilities",
        },
      ] as any,
    },
  ],
}
