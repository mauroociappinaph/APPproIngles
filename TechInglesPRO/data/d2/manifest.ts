import { Level } from '../../types';

export const levelD2Manifest: Level = {
  level: "D2",
  name: "Organizational Impact",
  color: "#10B981", // Emerald
  modules: [
      {
          title: "Scaling Teams & Culture",
          objective: "Learn to scale your influence beyond a single team by designing hiring processes and mentoring other leaders.",
          lessons: [
              { title: "Architecting a Hiring Process", path: "d2/module24-scaling-teams-culture/lesson01-architecting-hiring-process" },
              { title: "Mentoring Leaders (Train the Trainer)", path: "d2/module24-scaling-teams-culture/lesson02-mentoring-leaders" },
              { title: "Organizational Health & Transformation", path: "d2/module24-scaling-teams-culture/lesson03-organizational-health-transformation" },
          ] as any,
      },
      {
          title: "Driving Cross-Functional Initiatives",
          objective: "Learn the communication skills needed to lead large projects that span multiple teams or the entire organization.",
          lessons: [
              { title: "Presenting to the Whole Company (All-Hands)", path: "d2/module25-cross-functional-initiatives/lesson01-presenting-at-all-hands" },
              { title: "Writing a Request For Comments (RFC)", path: "d2/module25-cross-functional-initiatives/lesson02-writing-an-rfc" },
          ] as any,
      },
      {
        title: "Tech Entrepreneurship",
        objective: "Master the language of innovation, from launching a startup to securing funding and scaling a business.",
        lessons: [
            { title: "Startup Launch & Funding Strategy", path: "d2/module26-tech-entrepreneurship/lesson01-startup-launch" },
        ] as any,
      },
       {
          title: "Frontier Industries",
          objective: "Communicate and manage advanced technology in specific frontier industries like aerospace, sports analytics, and automated logistics.",
          lessons: [
               { title: "Aerospace & Aeronautics Tech", path: "d2/module27-frontier-industries/lesson01-aerospace-tech" },
               { title: "Sports Analytics & Human Performance", path: "d2/module27-frontier-industries/lesson02-sports-analytics" },
               { title: "Advanced Logistics & Supply Chain Tech", path: "d2/module27-frontier-industries/lesson03-supply-chain-tech" },
          ] as any,
      },
  ],
};