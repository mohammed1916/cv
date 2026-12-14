// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template moves a candidate point towards each fixed point with weights, repeating until the move is tiny.
import { python } from './algorithm';

const SIMILAR = [
  { number: 69, title: 'Sqrt(x)', relation: 'similar_to', pattern: 'an iterative numeric search that refines an estimate' },
  { number: 367, title: 'Valid Perfect Square', relation: 'similar_to', pattern: 'a numeric search over a range of candidates' },
  { number: 4, title: 'Median of Two Sorted Arrays', relation: 'similar_to', pattern: 'narrows a numeric range by comparing two sides' },
];

export const template = {
  category: 'Numerical optimisation',
  pattern: 'Weighted iteration towards the centre',
  templateName: 'weighted-iteration-centre',
  title: 'Best position for a service centre',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Stopping rule', text: 'Change the tolerance or the number of rounds.' },
    { name: 'Start point', text: 'Start from the centroid of the points instead of the average.' },
    { name: 'Three dimensions', text: 'Use the same update with a third coordinate.' },
  ],
  patterns: [
    { name: 'Pull towards each point', text: 'Each point pulls the estimate in proportion to its inverse distance.' },
    { name: 'Repeat until still', text: 'The estimate settles when the update is smaller than the tolerance.' },
    { name: 'Guard zero distance', text: 'A point at the estimate is handled separately to avoid dividing by zero.' },
  ],
};
