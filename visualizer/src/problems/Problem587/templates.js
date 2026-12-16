// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Convex hull with a stack.
import { python } from './algorithm';

const SIMILAR = [
  { number: 149, title: 'Max Points on a Line', relation: 'similar_to', pattern: 'tests collinear points with integer arithmetic' },
  { number: 469, title: 'Convex Polygon', relation: 'similar_to', pattern: 'uses the same cross product turn test' },
  { number: 1924, title: 'Erect the Fence II', relation: 'similar_to', pattern: 'wraps a point set with a boundary shape' },
];

export const template = {
  category: 'Geometry',
  pattern: 'Convex hull with a stack',
  templateName: 'convex-hull-stack',
  title: 'Erect the Fence',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Strict hull', text: 'Pop on a zero turn too to keep only corner points.' },
    { name: 'Other scan', text: 'Use a gift-wrapping scan instead of sorting.' },
  ],
  patterns: [
    { name: 'Cross product', text: 'The sign of the cross product says left or right turn.' },
    { name: 'Stack hull', text: 'Pop the last point while the new point turns the wrong way.' },
  ],
};
