import { Level } from '../types';
import { levelA1Manifest } from './a1/manifest';
import { levelA2Manifest } from './a2/manifest';
import { levelB1Manifest } from './b1/manifest';
import { levelB2Manifest } from './b2/manifest';
import { levelC1Manifest } from './c1/manifest';
import { levelC2Manifest } from './c2/manifest';
import { levelD1Manifest } from './d1/manifest';
import { levelD2Manifest } from './d2/manifest';
import { levelD3Manifest } from './d3/manifest';
import { levelE1Manifest } from './e1/manifest';
import { levelE2Manifest } from './e2/manifest';
import { crossCuttingSkillsManifest } from './cross-cutting/manifest';

// This manifest now simply aggregates the modularized manifests from each level.
// This improves maintainability, reduces merge conflicts, and makes the project structure cleaner.
export const courseManifest: Level[] = [
  levelA1Manifest,
  levelA2Manifest,
  levelB1Manifest,
  levelB2Manifest,
  levelC1Manifest,
  levelC2Manifest,
  levelD1Manifest,
  levelD2Manifest,
  levelD3Manifest,
  levelE1Manifest,
  levelE2Manifest,
  crossCuttingSkillsManifest,
];
