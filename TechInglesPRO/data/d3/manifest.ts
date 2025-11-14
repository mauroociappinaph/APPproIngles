import { Level } from '../../types';

export const levelD3Manifest: Level = {
  level: "D3",
  name: "Master Strategy & Innovation",
  color: "#6366F1", // Indigo
  modules: [
      {
          title: "Strategic Communication & Launch",
          objective: "Master the art of delivering world-class product demos and strategic presentations at major tech events and launches.",
          lessons: [
              { title: "Complex Presentations & Product Demos", path: "d3/module26-master-strategy/lesson01-complex-presentations-demos" },
              { title: "Portfolio & Personal Branding", path: "d3/module26-master-strategy/lesson02-portfolio-branding" },
          ] as any,
      },
      {
          title: "Innovation Strategy",
          objective: "Communicate and defend disruptive technology strategies at an executive or board level.",
          lessons: [
              { title: "Global Tech Leadership & Innovation Strategy", path: "d3/module27-innovation-strategy/lesson01-global-tech-leadership" },
          ] as any,
      },
  ],
};
