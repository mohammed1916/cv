// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "Cycle detection",
  pattern: "Visited marking along chains",
  templateName: "visited-marking-along-chains",
  title: "Array Nesting",
  similarProblems: [
    { number: 287, title: "Find the Duplicate Number", relation: 'similar_to', pattern: "visited marking along chains" },
    { number: 41, title: "First Missing Positive", relation: 'similar_to', pattern: "visited marking along chains" },
  ],
  code: python,
  commonChanges: [
    { name: "Marking", text: "Mark visited cells in place to save space." },
    { name: "Start", text: "Each unvisited cell starts a new cycle walk." },
  ],
  patterns: [
    { name: "Permutation cycles", text: "The array is a permutation, so every chain loops." },
    { name: "Each cell once", text: "Visited cells are skipped, giving linear time." },
  ],
};
