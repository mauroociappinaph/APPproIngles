import { Lesson } from "../types.ts";

// This static mapping allows the build environment to detect all possible dynamic imports.
const lessonLoaders = {
  // A1
  "a1/module01-getting-started/lesson01-greetings-introductions": () =>
    import(
      "../data/a1/module01-getting-started/lesson01-greetings-introductions.ts"
    ),
  "a1/module01-getting-started/lesson02-personal-information": () =>
    import(
      "../data/a1/module01-getting-started/lesson02-personal-information.ts"
    ),
  "a1/module01-getting-started/lesson03-numbers-dates-schedules": () =>
    import(
      "../data/a1/module01-getting-started/lesson03-numbers-dates-schedules.ts"
    ),
  "a1/module01-getting-started/lesson04-asking-questions": () =>
    import("../data/a1/module01-getting-started/lesson04-asking-questions.ts"),
  "a1/module01-getting-started/lesson05-learning-in-context": () =>
    import(
      "../data/a1/module01-getting-started/lesson05-learning-in-context.ts"
    ),
  "a1/module01-getting-started/lesson06-thinking-in-systems": () =>
    import(
      "../data/a1/module01-getting-started/lesson06-thinking-in-systems.ts"
    ),
  "a1/module02-everyday-work-life/lesson01-daily-routine": () =>
    import("../data/a1/module02-everyday-work-life/lesson01-daily-routine.ts"),
  "a1/module02-everyday-work-life/lesson02-tools-of-trade": () =>
    import("../data/a1/module02-everyday-work-life/lesson02-tools-of-trade.ts"),
  "a1/module02-everyday-work-life/lesson03-following-instructions": () =>
    import(
      "../data/a1/module02-everyday-work-life/lesson03-following-instructions.ts"
    ),
  "a1/module02-everyday-work-life/lesson04-navigating-applications": () =>
    import(
      "../data/a1/module02-everyday-work-life/lesson04-navigating-applications.ts"
    ),
  "a1/module02-everyday-work-life/lesson05-current-actions": () =>
    import(
      "../data/a1/module02-everyday-work-life/lesson05-current-actions.ts"
    ),
  "a1/module02-everyday-work-life/lesson06-routines-and-reporting": () =>
    import(
      "../data/a1/module02-everyday-work-life/lesson06-routines-and-reporting.ts"
    ),
  "a1/module02-everyday-work-life/lesson07-basic-documentation": () =>
    import(
      "../data/a1/module02-everyday-work-life/lesson07-basic-documentation.ts"
    ),
  "a1/module02-everyday-work-life/lesson08-describing-tech-setup": () =>
    import(
      "../data/a1/module02-everyday-work-life/lesson08-describing-tech-setup.ts"
    ),
  "a1/module03-work-environment/lesson01-describing-workplace": () =>
    import(
      "../data/a1/module03-work-environment/lesson01-describing-workplace.ts"
    ),
  "a1/module03-work-environment/lesson02-roles-responsibilities": () =>
    import(
      "../data/a1/module03-work-environment/lesson02-roles-responsibilities.ts"
    ),
  "a1/module03-work-environment/lesson03-team-tasks": () =>
    import("../data/a1/module03-work-environment/lesson03-team-tasks.ts"),
  "a1/module03-work-environment/lesson04-onboarding": () =>
    import("../data/a1/module03-work-environment/lesson04-onboarding.ts"),
  "a1/module03-work-environment/lesson05-needs-and-abilities": () =>
    import(
      "../data/a1/module03-work-environment/lesson05-needs-and-abilities.ts"
    ),

  // A2
  "a2/module04-projects-collaboration/lesson01-working-on-project": () =>
    import(
      "../data/a2/module04-projects-collaboration/lesson01-working-on-project.ts"
    ),
  "a2/module04-projects-collaboration/lesson02-team-communication": () =>
    import(
      "../data/a2/module04-projects-collaboration/lesson02-team-communication.ts"
    ),
  "a2/module04-projects-collaboration/lesson03-team-collaboration": () =>
    import(
      "../data/a2/module04-projects-collaboration/lesson03-team-collaboration.ts"
    ),
  "a2/module04-projects-collaboration/lesson04-talking-about-past-experiences":
    () =>
      import(
        "../data/a2/module04-projects-collaboration/lesson04-talking-about-past-experiences.ts"
      ),
  "a2/module05-debugging-problem-solving/lesson01-describing-problems": () =>
    import(
      "../data/a2/module05-debugging-problem-solving/lesson01-describing-problems.ts"
    ),
  "a2/module05-debugging-problem-solving/lesson02-asking-for-help": () =>
    import(
      "../data/a2/module05-debugging-problem-solving/lesson02-asking-for-help.ts"
    ),
  "a2/module05-debugging-problem-solving/lesson03-qa-bug-reports": () =>
    import(
      "../data/a2/module05-debugging-problem-solving/lesson03-qa-bug-reports.ts"
    ),
  "a2/module05-debugging-problem-solving/lesson04-explaining-solutions": () =>
    import(
      "../data/a2/module05-debugging-problem-solving/lesson04-explaining-solutions.ts"
    ),
  "a2/module05-debugging-problem-solving/lesson05-bug-management": () =>
    import(
      "../data/a2/module05-debugging-problem-solving/lesson05-bug-management.ts"
    ),
  "a2/module05-debugging-problem-solving/lesson06-fetching-data-states": () =>
    import(
      "../data/a2/module05-debugging-problem-solving/lesson06-fetching-data-states.ts"
    ),
  "a2/module06-communication-at-work/lesson01-meetings-standups": () =>
    import(
      "../data/a2/module06-communication-at-work/lesson01-meetings-standups.ts"
    ),
  "a2/module06-communication-at-work/lesson02-making-suggestions": () =>
    import(
      "../data/a2/module06-communication-at-work/lesson02-making-suggestions.ts"
    ),
  "a2/module06-communication-at-work/lesson03-resource-planning-estimates":
    () =>
      import(
        "../data/a2/module06-communication-at-work/lesson03-resource-planning-estimates.ts"
      ),

  // B1
  "b1/module07-explaining-your-code/lesson01-code-structure": () =>
    import(
      "../data/b1/module07-explaining-your-code/lesson01-code-structure.ts"
    ),
  "b1/module07-explaining-your-code/lesson02-presenting-work": () =>
    import(
      "../data/b1/module07-explaining-your-code/lesson02-presenting-work.ts"
    ),
  "b1/module07-explaining-your-code/lesson03-cause-effect": () =>
    import("../data/b1/module07-explaining-your-code/lesson03-cause-effect.ts"),
  "b1/module07-explaining-your-code/lesson04-state-management-api-flow": () =>
    import(
      "../data/b1/module07-explaining-your-code/lesson04-state-management-api-flow.ts"
    ),
  "b1/module07-explaining-your-code/lesson05-legacy-deprecation": () =>
    import(
      "../data/b1/module07-explaining-your-code/lesson05-legacy-deprecation.ts"
    ),
  "b1/module07-explaining-your-code/lesson06-sdlc": () =>
    import("../data/b1/module07-explaining-your-code/lesson06-sdlc.ts"),
  "b1/module07-explaining-your-code/lesson07-narrating-experiences": () =>
    import(
      "../data/b1/module07-explaining-your-code/lesson07-narrating-experiences.ts"
    ),
  "b1/module08-feedback-collaboration/lesson01-giving-feedback": () =>
    import(
      "../data/b1/module08-feedback-collaboration/lesson01-giving-feedback.ts"
    ),
  "b1/module08-feedback-collaboration/lesson02-agreeing-disagreeing": () =>
    import(
      "../data/b1/module08-feedback-collaboration/lesson02-agreeing-disagreeing.ts"
    ),
  "b1/module08-feedback-collaboration/lesson03-open-source-contribution": () =>
    import(
      "../data/b1/module08-feedback-collaboration/lesson03-open-source-contribution.ts"
    ),
  "b1/module08-feedback-collaboration/lesson04-constructive-feedback": () =>
    import(
      "../data/b1/module08-feedback-collaboration/lesson04-constructive-feedback.ts"
    ),
  "b1/module08-feedback-collaboration/lesson05-remote-workflows": () =>
    import(
      "../data/b1/module08-feedback-collaboration/lesson05-remote-workflows.ts"
    ),
  "b1/module08-feedback-collaboration/lesson06-intro-product-ux": () =>
    import(
      "../data/b1/module08-feedback-collaboration/lesson06-intro-product-ux.ts"
    ),
  "b1/module08-feedback-collaboration/lesson07-ux-feedback-reporting": () =>
    import(
      "../data/b1/module08-feedback-collaboration/lesson07-ux-feedback-reporting.ts"
    ),
  "b1/module08-feedback-collaboration/lesson08-technical-debates": () =>
    import(
      "../data/b1/module08-feedback-collaboration/lesson08-technical-debates.ts"
    ),
  "b1/module08-feedback-collaboration/lesson09-customer-support": () =>
    import(
      "../data/b1/module08-feedback-collaboration/lesson09-customer-support.ts"
    ),
  "b1/module08-feedback-collaboration/lesson10-advanced-debates": () =>
    import(
      "../data/b1/module08-feedback-collaboration/lesson10-advanced-debates.ts"
    ),
  "b1/module09-meetings-presentations/lesson01-reporting-progress": () =>
    import(
      "../data/b1/module09-meetings-presentations/lesson01-reporting-progress.ts"
    ),
  "b1/module09-meetings-presentations/lesson02-reporting-discussions": () =>
    import(
      "../data/b1/module09-meetings-presentations/lesson02-reporting-discussions.ts"
    ),
  "b1/module09-meetings-presentations/lesson03-hypotheticals-recommendations":
    () =>
      import(
        "../data/b1/module09-meetings-presentations/lesson03-hypotheticals-recommendations.ts"
      ),
  "b1/module09-meetings-presentations/lesson04-future-perfect-passive": () =>
    import(
      "../data/b1/module09-meetings-presentations/lesson04-future-perfect-passive.ts"
    ),
  "b1/module10-agile-project-management/lesson01-agile-methods-scrum-kanban":
    () =>
      import(
        "../data/b1/module10-agile-project-management/lesson01-agile-methods-scrum-kanban.ts"
      ),
  "b1/module10-agile-project-management/lesson02-agile-planning": () =>
    import(
      "../data/b1/module10-agile-project-management/lesson02-agile-planning.ts"
    ),
  "b1/module10-agile-project-management/lesson03-product-discovery": () =>
    import(
      "../data/b1/module10-agile-project-management/lesson03-product-discovery.ts"
    ),
  "b2/module09-meetings-presentations/lesson04-future-perfect-passive": () =>
    import(
      "../data/b2/module09-meetings-presentations/lesson04-future-perfect-passive.ts"
    ),

  // B2
  "b2/module10-advanced-tech-discussions/lesson01-architecture-trade-offs":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson01-architecture-trade-offs.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson02-performance-optimization":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson02-performance-optimization.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson03-system-modeling": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson03-system-modeling.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson04-code-quality-tech-debt": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson04-code-quality-tech-debt.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson05-concurrency-parallelism":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson05-concurrency-parallelism.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson06-frameworks-ecosystems": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson06-frameworks-ecosystems.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson07-intro-ai-data": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson07-intro-ai-data.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson08-advanced-code-concepts": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson08-advanced-code-concepts.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson09-advanced-state-management":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson09-advanced-state-management.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson10-smart-architecture-bim": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson10-smart-architecture-bim.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson11-agrotech-foodtech": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson11-agrotech-foodtech.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson12-devops-cloud-serverless":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson12-devops-cloud-serverless.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson13-software-internationalization":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson13-software-internationalization.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson14-healthtech-bioinformatics":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson14-healthtech-bioinformatics.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson15-prompt-engineering-llms":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson15-prompt-engineering-llms.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson16-ai-multimedia-content": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson16-ai-multimedia-content.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson17-elearning-edtech": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson17-elearning-edtech.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson18-fintech-global-investment":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson18-fintech-global-investment.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson19-incident-analysis": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson19-incident-analysis.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson20-leadership-conflict-resolution":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson20-leadership-conflict-resolution.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson21-conditional-type-3": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson21-conditional-type-3.ts"
    ),
  "b2/module10-advanced-tech-discussions/lesson22-the-language-of-trade-offs":
    () =>
      import(
        "../data/b2/module10-advanced-tech-discussions/lesson22-the-language-of-trade-offs.ts"
      ),
  "b2/module10-advanced-tech-discussions/lesson23-presenting-data-graphs": () =>
    import(
      "../data/b2/module10-advanced-tech-discussions/lesson23-presenting-data-graphs.ts"
    ),
  "b2/module11-technical-writing/lesson01-writing-api-docs": () =>
    import(
      "../data/b2/module11-technical-writing/lesson01-writing-api-docs.ts"
    ),
  "b2/module11-technical-writing/lesson02-formal-technical-writing": () =>
    import(
      "../data/b2/module11-technical-writing/lesson02-formal-technical-writing.ts"
    ),
  "b2/module11-technical-writing/lesson03-accessible-inclusive-docs": () =>
    import(
      "../data/b2/module11-technical-writing/lesson03-accessible-inclusive-docs.ts"
    ),
  "b2/module11-technical-writing/lesson04-formal-reports": () =>
    import("../data/b2/module11-technical-writing/lesson04-formal-reports.ts"),
  "b2/module11-technical-writing/lesson05-future-perfect-passive": () =>
    import(
      "../data/b2/module11-technical-writing/lesson05-future-perfect-passive.ts"
    ),
  "b2/module12-interviews-professional-growth/lesson01-describing-experience":
    () =>
      import(
        "../data/b2/module12-interviews-professional-growth/lesson01-describing-experience.ts"
      ),
  "b2/module12-interviews-professional-growth/lesson02-professional-profiles-emails":
    () =>
      import(
        "../data/b2/module12-interviews-professional-growth/lesson02-professional-profiles-emails.ts"
      ),
  "b2/module12-interviews-professional-growth/lesson03-global-tech-networking":
    () =>
      import(
        "../data/b2/module12-interviews-professional-growth/lesson03-global-tech-networking.ts"
      ),
  "b2/module12-interviews-professional-growth/lesson04-technical-presentations":
    () =>
      import(
        "../data/b2/module12-interviews-professional-growth/lesson04-technical-presentations.ts"
      ),
  "b2/module13-english-as-a-lingua-franca/lesson01-simplification-clarity":
    () =>
      import(
        "../data/b2/module13-english-as-a-lingua-franca/lesson01-simplification-clarity.ts"
      ),
  "b2/module13-english-as-a-lingua-franca/lesson02-repairing-misunderstandings":
    () =>
      import(
        "../data/b2/module13-english-as-a-lingua-franca/lesson02-repairing-misunderstandings.ts"
      ),
  "b2/module13-english-as-a-lingua-franca/lesson03-checking-understanding":
    () =>
      import(
        "../data/b2/module13-english-as-a-lingua-franca/lesson03-checking-understanding.ts"
      ),
  "b2/module13-english-as-a-lingua-franca/lesson04-multicultural-team-dynamics":
    () =>
      import(
        "../data/b2/module13-english-as-a-lingua-franca/lesson04-multicultural-team-dynamics.ts"
      ),

  // C1
  "c1/module13-technical-leadership/lesson01-managing-teams": () =>
    import(
      "../data/c1/module13-technical-leadership/lesson01-managing-teams.ts"
    ),
  "c1/module13-technical-leadership/lesson02-diplomatic-communication": () =>
    import(
      "../data/c1/module13-technical-leadership/lesson02-diplomatic-communication.ts"
    ),
  "c1/module13-technical-leadership/lesson03-coaching-motivating": () =>
    import(
      "../data/c1/module13-technical-leadership/lesson03-coaching-motivating.ts"
    ),
  "c1/module13-technical-leadership/lesson04-devops-incident-management": () =>
    import(
      "../data/c1/module13-technical-leadership/lesson04-devops-incident-management.ts"
    ),
  "c1/module13-technical-leadership/lesson05-strategic-hypotheticals": () =>
    import(
      "../data/c1/module13-technical-leadership/lesson05-strategic-hypotheticals.ts"
    ),
  "c1/module13-technical-leadership/lesson06-advanced-argumentation": () =>
    import(
      "../data/c1/module13-technical-leadership/lesson06-advanced-argumentation.ts"
    ),
  "c1/module14-tech-ecosystem-trends/lesson01-devops-cloud": () =>
    import(
      "../data/c1/module14-tech-ecosystem-trends/lesson01-devops-cloud.ts"
    ),
  "c1/module14-tech-ecosystem-trends/lesson02-ai-data": () =>
    import("../data/c1/module14-tech-ecosystem-trends/lesson02-ai-data.ts"),
  "c1/module14-tech-ecosystem-trends/lesson03-writing-technical-papers": () =>
    import(
      "../data/c1/module14-tech-ecosystem-trends/lesson03-writing-technical-papers.ts"
    ),

  // C2
  "c2/module15-mastering-nuance-style/lesson01-idiomatic-english-for-tech":
    () =>
      import(
        "../data/c2/module15-mastering-nuance-style/lesson01-idiomatic-english-for-tech.ts"
      ),
  "c2/module15-mastering-nuance-style/lesson02-logic-paradoxes": () =>
    import(
      "../data/c2/module15-mastering-nuance-style/lesson02-logic-paradoxes.ts"
    ),
  "c2/module15-mastering-nuance-style/lesson03-inversions-ellipsis": () =>
    import(
      "../data/c2/module15-mastering-nuance-style/lesson03-inversions-ellipsis.ts"
    ),
  "c2/module15-mastering-nuance-style/lesson04-strategic-metaphors": () =>
    import(
      "../data/c2/module15-mastering-nuance-style/lesson04-strategic-metaphors.ts"
    ),
  "c2/module16-global-communication/lesson01-public-speaking-writing": () =>
    import(
      "../data/c2/module16-global-communication/lesson01-public-speaking-writing.ts"
    ),
  "c2/module16-global-communication/lesson02-technical-blogging-podcasting":
    () =>
      import(
        "../data/c2/module16-global-communication/lesson02-technical-blogging-podcasting.ts"
      ),
  "c2/module17-negotiation-conflict-resolution/lesson01-negotiating-features-deadlines":
    () =>
      import(
        "../data/c2/module17-negotiation-conflict-resolution/lesson01-negotiating-features-deadlines.ts"
      ),
  "c2/module17-negotiation-conflict-resolution/lesson02-handling-disagreements":
    () =>
      import(
        "../data/c2/module17-negotiation-conflict-resolution/lesson02-handling-disagreements.ts"
      ),
  "c2/module17-negotiation-conflict-resolution/lesson03-tech-negotiation-deal-making":
    () =>
      import(
        "../data/c2/module17-negotiation-conflict-resolution/lesson03-tech-negotiation-deal-making.ts"
      ),
  "c2/module17-negotiation-conflict-resolution/lesson04-moderating-panels-workshops":
    () =>
      import(
        "../data/c2/module17-negotiation-conflict-resolution/lesson04-moderating-panels-workshops.ts"
      ),
  "c2/module18-technical-storytelling/lesson01-telling-story-of-project": () =>
    import(
      "../data/c2/module18-technical-storytelling/lesson01-telling-story-of-project.ts"
    ),
  "c2/module18-technical-storytelling/lesson02-simplifying-complex-ideas": () =>
    import(
      "../data/c2/module18-technical-storytelling/lesson02-simplifying-complex-ideas.ts"
    ),
  "c2/module18-technical-storytelling/lesson03-data-storytelling": () =>
    import(
      "../data/c2/module18-technical-storytelling/lesson03-data-storytelling.ts"
    ),
  "c2/module19-ethics-responsible-tech/lesson01-privacy-data-ethics": () =>
    import(
      "../data/c2/module19-ethics-responsible-tech/lesson01-privacy-data-ethics.ts"
    ),
  "c2/module19-ethics-responsible-tech/lesson02-ai-responsibility": () =>
    import(
      "../data/c2/module19-ethics-responsible-tech/lesson02-ai-responsibility.ts"
    ),
  "c2/module19-ethics-responsible-tech/lesson03-legal-compliance-defense": () =>
    import(
      "../data/c2/module19-ethics-responsible-tech/lesson03-legal-compliance-defense.ts"
    ),
  "c2/module19-ethics-responsible-tech/lesson04-data-governance-big-data": () =>
    import(
      "../data/c2/module19-ethics-responsible-tech/lesson04-data-governance-big-data.ts"
    ),
  "c2/module19-ethics-responsible-tech/lesson05-debating-responsible-innovation":
    () =>
      import(
        "../data/c2/module19-ethics-responsible-tech/lesson05-debating-responsible-innovation.ts"
      ),
  "c2/module19-ethics-responsible-tech/lesson06-healthtech-bioinformatics":
    () =>
      import(
        "../data/c2/module19-ethics-responsible-tech/lesson06-healthtech-bioinformatics.ts"
      ),
  "c2/module19-ethics-responsible-tech/lesson07-regulatory-english": () =>
    import(
      "../data/c2/module19-ethics-responsible-tech/lesson07-regulatory-english.ts"
    ),
  "c2/module19-ethics-responsible-tech/lesson08-legaltech-digital-justice":
    () =>
      import(
        "../data/c2/module19-ethics-responsible-tech/lesson08-legaltech-digital-justice.ts"
      ),
  "c2/module20-global-impact-innovation/lesson01-pitching-innovative-ideas":
    () =>
      import(
        "../data/c2/module20-global-impact-innovation/lesson01-pitching-innovative-ideas.ts"
      ),
  "c2/module20-global-impact-innovation/lesson02-technology-and-society": () =>
    import(
      "../data/c2/module20-global-impact-innovation/lesson02-technology-and-society.ts"
    ),
  "c2/module20-global-impact-innovation/lesson03-tech-paradigm-shifts": () =>
    import(
      "../data/c2/module20-global-impact-innovation/lesson03-tech-paradigm-shifts.ts"
    ),
  "c2/module20-global-impact-innovation/lesson04-formulating-tech-thesis": () =>
    import(
      "../data/c2/module20-global-impact-innovation/lesson04-formulating-tech-thesis.ts"
    ),
  "c2/module20-global-impact-innovation/lesson05-writing-white-papers": () =>
    import(
      "../data/c2/module20-global-impact-innovation/lesson05-writing-white-papers.ts"
    ),
  "c2/module20-global-impact-innovation/lesson06-disruptive-tech-analysis":
    () =>
      import(
        "../data/c2/module20-global-impact-innovation/lesson06-disruptive-tech-analysis.ts"
      ),
  "c2/module20-global-impact-innovation/lesson07-web3-metaverse": () =>
    import(
      "../data/c2/module20-global-impact-innovation/lesson07-web3-metaverse.ts"
    ),
  "c2/module21-cross-cultural-communication/lesson01-british-vs-american": () =>
    import(
      "../data/c2/module21-cross-cultural-communication/lesson01-british-vs-american.ts"
    ),
  "c2/module21-cross-cultural-communication/lesson02-mastering-register": () =>
    import(
      "../data/c2/module21-cross-cultural-communication/lesson02-mastering-register.ts"
    ),
  "c2/module21-cross-cultural-communication/lesson03-real-talk": () =>
    import(
      "../data/c2/module21-cross-cultural-communication/lesson03-real-talk.ts"
    ),

  // D1
  "d1/module22-strategic-leadership/lesson01-technical-roadmap": () =>
    import(
      "../data/d1/module22-strategic-leadership/lesson01-technical-roadmap.ts"
    ),
  "d1/module22-strategic-leadership/lesson02-managing-up": () =>
    import("../data/d1/module22-strategic-leadership/lesson02-managing-up.ts"),
  "d1/module22-strategic-leadership/lesson03-stakeholder-communication": () =>
    import(
      "../data/d1/module22-strategic-leadership/lesson03-stakeholder-communication.ts"
    ),
  "d1/module22-strategic-leadership/lesson04-high-impact-presentations": () =>
    import(
      "../data/d1/module22-strategic-leadership/lesson04-high-impact-presentations.ts"
    ),
  "d1/module22-strategic-leadership/lesson05-executive-communication": () =>
    import(
      "../data/d1/module22-strategic-leadership/lesson05-executive-communication.ts"
    ),
  "d1/module23-advanced-persuasion/lesson01-building-a-business-case": () =>
    import(
      "../data/d1/module23-advanced-persuasion/lesson01-building-a-business-case.ts"
    ),
  "d1/module23-advanced-persuasion/lesson02-mediating-high-stakes-conflicts":
    () =>
      import(
        "../data/d1/module23-advanced-persuasion/lesson02-mediating-high-stakes-conflicts.ts"
      ),
  "d1/module23-advanced-persuasion/lesson03-tech-sales-demos": () =>
    import(
      "../data/d1/module23-advanced-persuasion/lesson03-tech-sales-demos.ts"
    ),
  "d1/module23-advanced-persuasion/lesson04-advanced-ux-research": () =>
    import(
      "../data/d1/module23-advanced-persuasion/lesson04-advanced-ux-research.ts"
    ),
  "d1/module23-advanced-persuasion/lesson05-neuroscience-ux-ai": () =>
    import(
      "../data/d1/module23-advanced-persuasion/lesson05-neuroscience-ux-ai.ts"
    ),
  "d1/module24-govtech-cybersecurity/lesson01-digital-forensics": () =>
    import(
      "../data/d1/module24-govtech-cybersecurity/lesson01-digital-forensics.ts"
    ),
  "d1/module24-govtech-cybersecurity/lesson02-ethical-surveillance": () =>
    import(
      "../data/d1/module24-govtech-cybersecurity/lesson02-ethical-surveillance.ts"
    ),
  "d1/module24-govtech-cybersecurity/lesson03-cybersecurity-incident-response":
    () =>
      import(
        "../data/d1/module24-govtech-cybersecurity/lesson03-cybersecurity-incident-response.ts"
      ),
  "d1/module24-govtech-cybersecurity/lesson04-ethical-hacking-pentesting": () =>
    import(
      "../data/d1/module24-govtech-cybersecurity/lesson04-ethical-hacking-pentesting.ts"
    ),

  // D2
  "d2/module24-scaling-teams-culture/lesson01-architecting-hiring-process":
    () =>
      import(
        "../data/d2/module24-scaling-teams-culture/lesson01-architecting-hiring-process.ts"
      ),
  "d2/module24-scaling-teams-culture/lesson02-mentoring-leaders": () =>
    import(
      "../data/d2/module24-scaling-teams-culture/lesson02-mentoring-leaders.ts"
    ),
  "d2/module24-scaling-teams-culture/lesson03-organizational-health-transformation":
    () =>
      import(
        "../data/d2/module24-scaling-teams-culture/lesson03-organizational-health-transformation.ts"
      ),
  "d2/module25-cross-functional-initiatives/lesson01-presenting-at-all-hands":
    () =>
      import(
        "../data/d2/module25-cross-functional-initiatives/lesson01-presenting-at-all-hands.ts"
      ),
  "d2/module25-cross-functional-initiatives/lesson02-writing-an-rfc": () =>
    import(
      "../data/d2/module25-cross-functional-initiatives/lesson02-writing-an-rfc.ts"
    ),
  "d2/module26-tech-entrepreneurship/lesson01-startup-launch": () =>
    import(
      "../data/d2/module26-tech-entrepreneurship/lesson01-startup-launch.ts"
    ),
  "d2/module27-frontier-industries/lesson01-aerospace-tech": () =>
    import(
      "../data/d2/module27-frontier-industries/lesson01-aerospace-tech.ts"
    ),
  "d2/module27-frontier-industries/lesson02-sports-analytics": () =>
    import(
      "../data/d2/module27-frontier-industries/lesson02-sports-analytics.ts"
    ),
  "d2/module27-frontier-industries/lesson03-supply-chain-tech": () =>
    import(
      "../data/d2/module27-frontier-industries/lesson03-supply-chain-tech.ts"
    ),

  // D3
  "d3/module26-master-strategy/lesson01-complex-presentations-demos": () =>
    import(
      "../data/d3/module26-master-strategy/lesson01-complex-presentations-demos.ts"
    ),
  "d3/module26-master-strategy/lesson02-portfolio-branding": () =>
    import(
      "../data/d3/module26-master-strategy/lesson02-portfolio-branding.ts"
    ),
  "d3/module27-innovation-strategy/lesson01-global-tech-leadership": () =>
    import(
      "../data/d3/module27-innovation-strategy/lesson01-global-tech-leadership.ts"
    ),

  // E1
  "e1/module26-public-thought-leadership/lesson01-writing-a-tech-blog": () =>
    import(
      "../data/e1/module26-public-thought-leadership/lesson01-writing-a-tech-blog.ts"
    ),
  "e1/module26-public-thought-leadership/lesson02-preparing-a-keynote": () =>
    import(
      "../data/e1/module26-public-thought-leadership/lesson02-preparing-a-keynote.ts"
    ),
  "e1/module26-public-thought-leadership/lesson03-global-thought-leadership":
    () =>
      import(
        "../data/e1/module26-public-thought-leadership/lesson03-global-thought-leadership.ts"
      ),
  "e1/module27-shaping-industry-standards/lesson01-participating-in-standards-bodies":
    () =>
      import(
        "../data/e1/module27-shaping-industry-standards/lesson01-participating-in-standards-bodies.ts"
      ),
  "e1/module27-shaping-industry-standards/lesson02-championing-an-oss-project":
    () =>
      import(
        "../data/e1/module27-shaping-industry-standards/lesson02-championing-an-oss-project.ts"
      ),
  "e1/module27-shaping-industry-standards/lesson03-advanced-oss-leadership":
    () =>
      import(
        "../data/e1/module27-shaping-industry-standards/lesson03-advanced-oss-leadership.ts"
      ),
  "e1/module30-global-impact-diplomacy/lesson01-digital-diplomacy": () =>
    import(
      "../data/e1/module30-global-impact-diplomacy/lesson01-digital-diplomacy.ts"
    ),
  "e1/module30-global-impact-diplomacy/lesson02-digital-public-policy": () =>
    import(
      "../data/e1/module30-global-impact-diplomacy/lesson02-digital-public-policy.ts"
    ),
  "e1/module30-global-impact-diplomacy/lesson03-social-impact-ngos": () =>
    import(
      "../data/e1/module30-global-impact-diplomacy/lesson03-social-impact-ngos.ts"
    ),

  // E2
  "e2/module28-the-future-of-technology/lesson01-debating-emerging-paradigms":
    () =>
      import(
        "../data/e2/module28-the-future-of-technology/lesson01-debating-emerging-paradigms.ts"
      ),
  "e2/module28-the-future-of-technology/lesson02-formulating-a-tech-thesis":
    () =>
      import(
        "../data/e2/module28-the-future-of-technology/lesson02-formulating-a-tech-thesis.ts"
      ),
  "e2/module28-the-future-of-technology/lesson03-interstellar-exploration":
    () =>
      import(
        "../data/e2/module28-the-future-of-technology/lesson03-interstellar-exploration.ts"
      ),
  "e2/module29-philosophy-of-tech/lesson01-the-philosophy-of-code": () =>
    import(
      "../data/e2/module29-philosophy-of-tech/lesson01-the-philosophy-of-code.ts"
    ),
  "e2/module29-philosophy-of-tech/lesson02-unintended-consequences": () =>
    import(
      "../data/e2/module29-philosophy-of-tech/lesson02-unintended-consequences.ts"
    ),
  "e2/module29-philosophy-of-tech/lesson03-conscious-ai-philosophy": () =>
    import(
      "../data/e2/module29-philosophy-of-tech/lesson03-conscious-ai-philosophy.ts"
    ),
  "e2/module29-philosophy-of-tech/lesson04-digital-mental-health-ai-psychology":
    () =>
      import(
        "../data/e2/module29-philosophy-of-tech/lesson04-digital-mental-health-ai-psychology.ts"
      ),
  "e2/module29-philosophy-of-tech/lesson05-extreme-sustainability-ethics": () =>
    import(
      "../data/e2/module29-philosophy-of-tech/lesson05-extreme-sustainability-ethics.ts"
    ),
  "e2/module30-theoretical-frontier-tech/lesson01-temporal-mechanics": () =>
    import(
      "../data/e2/module30-theoretical-frontier-tech/lesson01-temporal-mechanics.ts"
    ),
  "e2/module30-theoretical-frontier-tech/lesson02-disruptive-tech-analysis":
    () =>
      import(
        "../data/e2/module30-theoretical-frontier-tech/lesson02-disruptive-tech-analysis.ts"
      ),
  "e2/module30-theoretical-frontier-tech/lesson03-biohacking-neurotech": () =>
    import(
      "../data/e2/module30-theoretical-frontier-tech/lesson03-biohacking-neurotech.ts"
    ),
  "e2/module31-advanced-sustainability/lesson01-geoengineering-planetary-health":
    () =>
      import(
        "../data/e2/module31-advanced-sustainability/lesson01-geoengineering-planetary-health.ts"
      ),
  "e2/module31-advanced-sustainability/lesson02-circular-innovation": () =>
    import(
      "../data/e2/module31-advanced-sustainability/lesson02-circular-innovation.ts"
    ),
  "e2/module31-advanced-sustainability/lesson03-green-tech-sustainability":
    () =>
      import(
        "../data/e2/module31-advanced-sustainability/lesson03-green-tech-sustainability.ts"
      ),
  "e2/module31-advanced-sustainability/lesson04-rural-development-tech": () =>
    import(
      "../data/e2/module31-advanced-sustainability/lesson04-rural-development-tech.ts"
    ),
  "e2/module31-advanced-sustainability/lesson05-circular-economy-recycling-tech":
    () =>
      import(
        "../data/e2/module31-advanced-sustainability/lesson05-circular-economy-recycling-tech.ts"
      ),
  "e2/module32-emerging-trends/lesson01-debating-emerging-trends": () =>
    import(
      "../data/e2/module32-emerging-trends/lesson01-debating-emerging-trends.ts"
    ),
  "e2/module32-emerging-trends/lesson02-quantum-computing": () =>
    import("../data/e2/module32-emerging-trends/lesson02-quantum-computing.ts"),
  "e2/module32-emerging-trends/lesson03-metaverse-ownership": () =>
    import(
      "../data/e2/module32-emerging-trends/lesson03-metaverse-ownership.ts"
    ),
  "e2/module32-emerging-trends/lesson04-digital-art-culture": () =>
    import(
      "../data/e2/module32-emerging-trends/lesson04-digital-art-culture.ts"
    ),
  "e2/module32-emerging-trends/lesson05-disruptive-education-neuro-edtech":
    () =>
      import(
        "../data/e2/module32-emerging-trends/lesson05-disruptive-education-neuro-edtech.ts"
      ),
  "e2/module32-emerging-trends/lesson06-gaming-esports-xr": () =>
    import("../data/e2/module32-emerging-trends/lesson06-gaming-esports-xr.ts"),
  "e2/module32-emerging-trends/lesson07-fashiontech-wearables": () =>
    import(
      "../data/e2/module32-emerging-trends/lesson07-fashiontech-wearables.ts"
    ),
  "e2/module32-emerging-trends/lesson08-digital-art-ai-creativity": () =>
    import(
      "../data/e2/module32-emerging-trends/lesson08-digital-art-ai-creativity.ts"
    ),
  "e2/module32-emerging-trends/lesson09-robotics-multimodal-ai": () =>
    import(
      "../data/e2/module32-emerging-trends/lesson09-robotics-multimodal-ai.ts"
    ),

  // Cross-cutting
  "cross-cutting/module01-core-it-numeracy/lesson01-numbers-dates-timezones":
    () =>
      import(
        "../data/cross-cutting/module01-core-it-numeracy/lesson01-numbers-dates-timezones.ts"
      ),
  "cross-cutting/module02-professional-communication/lesson01-company-acronyms-jargon":
    () =>
      import(
        "../data/cross-cutting/module02-professional-communication/lesson01-company-acronyms-jargon.ts"
      ),
  "cross-cutting/module02-professional-communication/lesson02-false-friends":
    () =>
      import(
        "../data/cross-cutting/module02-professional-communication/lesson02-false-friends.ts"
      ),
  "cross-cutting/module02-professional-communication/lesson03-spelling-and-phonetics":
    () =>
      import(
        "../data/cross-cutting/module02-professional-communication/lesson03-spelling-and-phonetics.ts"
      ),
  "cross-cutting/module02-professional-communication/lesson04-commands-and-shortcuts":
    () =>
      import(
        "../data/cross-cutting/module02-professional-communication/lesson04-commands-and-shortcuts.ts"
      ),
  "cross-cutting/module02-professional-communication/lesson05-soft-skills-micro-negotiation":
    () =>
      import(
        "../data/cross-cutting/module02-professional-communication/lesson05-soft-skills-micro-negotiation.ts"
      ),
  "cross-cutting/module03-it-pronunciation-prosody/lesson01-key-pronunciation":
    () =>
      import(
        "../data/cross-cutting/module03-it-pronunciation-prosody/lesson01-key-pronunciation.ts"
      ),
  "cross-cutting/module04-intercultural-communication/lesson01-communication-breakdown":
    () =>
      import(
        "../data/cross-cutting/module04-intercultural-communication/lesson01-communication-breakdown.ts"
      ),
  "cross-cutting/module04-intercultural-communication/lesson02-high-vs-low-context":
    () =>
      import(
        "../data/cross-cutting/module04-intercultural-communication/lesson02-high-vs-low-context.ts"
      ),
  "cross-cutting/module04-intercultural-communication/lesson03-practical-intercultural-scenarios":
    () =>
      import(
        "../data/cross-cutting/module04-intercultural-communication/lesson03-practical-intercultural-scenarios.ts"
      ),
  "cross-cutting/module05-foundational-pronunciation/lesson01-s-ed-endings":
    () =>
      import(
        "../data/cross-cutting/module05-foundational-pronunciation/lesson01-s-ed-endings.ts"
      ),
  "cross-cutting/module05-foundational-pronunciation/lesson02-schwa-sound":
    () =>
      import(
        "../data/cross-cutting/module05-foundational-pronunciation/lesson02-schwa-sound.ts"
      ),
  "cross-cutting/module05-foundational-pronunciation/lesson03-th-sounds": () =>
    import(
      "../data/cross-cutting/module05-foundational-pronunciation/lesson03-th-sounds.ts"
    ),
  "cross-cutting/module05-foundational-pronunciation/lesson04-word-stress-basics":
    () =>
      import(
        "../data/cross-cutting/module05-foundational-pronunciation/lesson04-word-stress-basics.ts"
      ),
  "cross-cutting/module06-essential-phrases/lesson01-core-communication-chunks":
    () =>
      import(
        "../data/cross-cutting/module06-essential-phrases/lesson01-core-communication-chunks.ts"
      ),
  "cross-cutting/module07-slang-and-jargon/lesson01-what-is-slang": () =>
    import(
      "../data/cross-cutting/module07-slang-and-jargon/lesson01-what-is-slang.ts"
    ),
};

export const getLessonByPath = async (path: string): Promise<Lesson> => {
  const loader = (lessonLoaders as Record<string, () => Promise<any>>)[path];

  if (!loader) {
    throw new Error(`No loader found for lesson path: ${path}`);
  }

  const module = await loader();

  // Assuming each lesson file has a default export or a consistently named export
  const lessonKey = Object.keys(module)[0];
  if (!lessonKey || !module[lessonKey]) {
    throw new Error(`Lesson data not found in module: ${path}`);
  }

  return module[lessonKey] as Lesson;
};
