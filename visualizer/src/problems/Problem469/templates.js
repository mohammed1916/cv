// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Cross product sign at each vertex.
import { python } from './algorithm';

const SIMILAR = [
  { number: 587, title: 'Erect the Fence', relation: 'similar_to', pattern: 'uses the same cross product turn test on points' },
  { number: 149, title: 'Max Points on a Line', relation: 'similar_to', pattern: 'tests collinearity with integer arithmetic' },
  { number: 223, title: 'Rectangle Area', relation: 'similar_to', pattern: 'basic coordinate geometry on integer points' },
];

export const template = {
  category: 'Geometry',
  pattern: 'Cross product sign at each vertex',
  templateName: 'cross-product-turns',
  title: 'Convex Polygon',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Strict convexity', text: 'Treat a zero turn as a failure when straight vertices are not allowed.' },
    { name: 'Orientation', text: 'Accept either all left turns or all right turns.' },
  ],
  patterns: [
    { name: 'Cross product', text: 'The sign of the cross product of two edges tells the turn direction.' },
    { name: 'Wrap around', text: 'The last vertex connects back to the first, so test those corners too.' },
  ],
};
