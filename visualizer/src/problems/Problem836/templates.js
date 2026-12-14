// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a strict interval test on each axis.
import { python } from './algorithm';

const SIMILAR = [
  { number: 223, title: 'Rectangle Area', relation: 'similar_to', pattern: 'overlap of two intervals on each axis' },
  { number: 850, title: 'Rectangle Area II', relation: 'variation_of', pattern: 'overlap of many rectangles with the same axis test' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a single pass comparison test' },
];

export const template = {
  category: 'Geometry',
  pattern: 'Interval overlap on two axes',
  templateName: 'interval-overlap-axes',
  title: 'Rectangle overlap',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Touching edges', text: 'A shared edge is not an overlap, so the comparison is strict.' },
    { name: 'Area of overlap', text: 'Return the overlapping area from the same interval endpoints.' },
    { name: 'Many rectangles', text: 'Sweep the axes to handle a set of rectangles.' },
  ],
  patterns: [
    { name: 'Overlap needs both axes', text: 'Two rectangles overlap only when their intervals overlap on the horizontal and the vertical axis.' },
    { name: 'Compare endpoints', text: 'Each axis is a strict comparison of the right and left ends.' },
    { name: 'Constant time', text: 'The test takes a fixed number of comparisons.' },
  ],
};
