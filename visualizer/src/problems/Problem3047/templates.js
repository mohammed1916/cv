// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Geometry',
  pattern: "Pairwise overlap",
  templateName: "find-the-largest-area-of-square-inside-two-rectangles",
  title: "Find the Largest Area of Square Inside Two Rectangles",
  similarProblems: [
    { number: 836, title: 'Rectangle Overlap', relation: 'similar_to', pattern: 'test whether two rectangles overlap' },
    { number: 223, title: 'Rectangle Area', relation: 'similar_to', pattern: 'compute the overlap box of two rectangles' },
  ],
  code: python,
  commonChanges: [
    { name: 'More than two rectangles', text: 'Intersect more rectangles at once and keep the running overlap.' },
    { name: 'Count not area', text: 'Return how many pairs fit a square of a given side instead of the largest.' },
  ],
  patterns: [
    { name: 'Overlap box', text: 'Take the larger of the left edges and the smaller of the right edges, and the same for the vertical sides.' },
    { name: 'Shorter side', text: 'The largest square inside the box has the shorter side of the overlap.' },
  ],
};
