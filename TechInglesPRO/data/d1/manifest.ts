import { Level } from '../../types';

export const levelD1Manifest: Level = {
  level: "D1",
  name: "Strategic Direction",
  color: "#F59E0B", // Amber
  modules: [
      {
          title: "Influencing Technical Strategy",
          objective: "Develop the language and strategic thinking to influence the long-term technical direction of an organization.",
          lessons: [
              { title: "Crafting the Technical Roadmap", path: "d1/module22-strategic-leadership/lesson01-technical-roadmap" },
              { title: "Communicating with Executives (Managing Up)", path: "d1/module22-strategic-leadership/lesson02-managing-up" },
              { title: "Stakeholder Communication & Reporting", path: "d1/module22-strategic-leadership/lesson03-stakeholder-communication" },
              { title: "High-Impact Presentations: Rhetoric & Emphasis", path: "d1/module22-strategic-leadership/lesson04-high-impact-presentations" },
              { title: "Executive Communication: Boardroom & C-Suite Language", path: "d1/module22-strategic-leadership/lesson05-executive-communication" },
          ] as any,
      },
      {
          title: "Advanced Negotiation & Persuasion",
          objective: "Master the art of building compelling arguments for technical initiatives and resolving high-level disagreements.",
          lessons: [
              { title: "Building a Business Case", path: "d1/module23-advanced-persuasion/lesson01-building-a-business-case" },
              { title: "Mediating High-Stakes Conflicts", path: "d1/module23-advanced-persuasion/lesson02-mediating-high-stakes-conflicts" },
              { title: "Tech Sales & International Product Demos", path: "d1/module23-advanced-persuasion/lesson03-tech-sales-demos" },
              { title: "Presenting UX Research & Inclusive Design", path: "d1/module23-advanced-persuasion/lesson04-advanced-ux-research" },
              { title: "Applied Neuroscience in UX & Personalized AI", path: "d1/module23-advanced-persuasion/lesson05-neuroscience-ux-ai" },
          ] as any,
      },
      {
          title: "GovTech & Cyber Security",
          objective: "Communicate and manage technology in governments, defense, critical infrastructure, and international crisis response.",
          lessons: [
              { title: "Digital Forensics & Investigation", path: "d1/module24-govtech-cybersecurity/lesson01-digital-forensics" },
              { title: "Ethical Surveillance & Automated Justice", path: "d1/module24-govtech-cybersecurity/lesson02-ethical-surveillance" },
              { title: "Cybersecurity & Incident Response", path: "d1/module24-govtech-cybersecurity/lesson03-cybersecurity-incident-response" },
              { title: "Critical Cybersecurity & Ethical Hacking", path: "d1/module24-govtech-cybersecurity/lesson04-ethical-hacking-pentesting" },
          ] as any,
      },
  ],
};
