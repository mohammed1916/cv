// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Dynamic Programming",
  pattern: "Grid path counting",
  templateName: "grid-paths-with-blocks",
  title: "Unique Paths II",
  similarProblems: [
    { number: 62, title: "Unique Paths", relation: 'similar_to', pattern: "grid path counting" },
    { number: 64, title: "Minimum Path Sum", relation: 'similar_to', pattern: "grid path counting" },
    { number: 120, title: "Triangle", relation: 'similar_to', pattern: "grid path counting" },
  ],
  code: python,
  commonChanges: [
    { name: "Rolling row", text: "Keep one row of counts to use constant extra space." },
    { name: "Costs", text: "Replace the sum of counts with a minimum of costs." },
  ],
  patterns: [
    { name: "Blocked cells", text: "Set a blocked cell to zero so it adds nothing downstream." },
    { name: "Edge initialisation", text: "The first row and column inherit from one neighbour only." },
  ],
};
