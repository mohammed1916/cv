// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Generated from meta.js and the main approach. The Python code is the folder's own solution (algorithm.js).
import { python } from './algorithm';

export const template = {
  category: "Math",
  pattern: "Union-find with pointers",
  templateName: "power-grid-maintenance",
  title: "Power Grid Maintenance",
  similarProblems: [
    { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'connected groups' },
    { number: 721, title: 'Accounts Merge', relation: 'similar_to', pattern: 'union-find' },
  ],
  code: python,
  commonChanges: [
    { name: 'Offline', text: 'Process queries backwards to avoid deletion.' },
    { name: 'Lowest id', text: 'Keep a sorted set of online stations per grid.' },
    { name: 'Larger input', text: 'Use a heap with lazy deletion.' },
  ],
  patterns: [
    { name: "Union-find with pointers", text: "Group connected stations with union-find, and keep a pointer to the smallest online station in each component." },
  ],
};
