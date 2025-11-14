import { Level } from '../../types';

export const levelE1Manifest: Level = {
  level: "E1",
  name: "Industry Influence",
  color: "#EF4444", // Red
  modules: [
      {
          title: "Public Thought Leadership & Communication",
          objective: "Develop the skills to share your expertise with the broader tech community, establish yourself as a thought leader, and create influential content.",
          lessons: [
              { title: "Public Thought Leadership & Communication", path: "e1/module26-public-thought-leadership/lesson01-writing-a-tech-blog" },
              { title: "High-Impact Keynotes & Panels", path: "e1/module26-public-thought-leadership/lesson02-preparing-a-keynote" },
              { title: "Viral Content & Influencer Strategy", path: "e1/module26-public-thought-leadership/lesson03-global-thought-leadership" },
          ] as any,
      },
      {
          title: "Shaping Industry Standards & OSS",
          objective: "Learn the language of formal debate and community building to influence the standards and tools used by the entire tech industry.",
          lessons: [
              { title: "Standards Bodies & Interoperability", path: "e1/module27-shaping-industry-standards/lesson01-participating-in-standards-bodies" },
              { title: "OSS Stewardship & Governance", path: "e1/module27-shaping-industry-standards/lesson02-championing-an-oss-project" },
              { title: "Growing OSS Communities", path: "e1/module27-shaping-industry-standards/lesson03-advanced-oss-leadership" },
          ] as any,
      },
      {
        title: "Tech Policy & Regulation",
        objective: "Understand and influence the legal and regulatory landscape of the global tech industry.",
        lessons: [
            { title: "Tech Policy Advocacy", path: "e1/module29-tech-policy-regulation/lesson01-tech-policy-advocacy" },
        ] as any,
      },
      {
          title: "Global Impact & Diplomacy",
          objective: "Communicate about technology projects for social impact, and analyze international digital policy and rights.",
          lessons: [
              { title: "Global Coalitions & Digital Diplomacy", path: "e1/module30-global-impact-diplomacy/lesson01-digital-diplomacy" },
              { title: "Advocacy & Digital Public Policy", path: "e1/module30-global-impact-diplomacy/lesson02-digital-public-policy" },
              { title: "NGOs & Sustainable Development", path: "e1/module30-global-impact-diplomacy/lesson03-social-impact-ngos" },
          ] as any,
      },
  ],
};