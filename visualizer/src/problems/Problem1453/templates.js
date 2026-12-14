// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the candidate-centre method: a best circle can be moved until it touches two points, so only those centres need counting.
import { python } from './algorithm';

const SIMILAR = [
  { number: 149, title: 'Max Points on a Line', relation: 'similar_to', pattern: 'fix one point, then count how many others share each direction from it' },
  { number: 452, title: 'Minimum Number of Arrows to Burst Balloons', relation: 'similar_to', pattern: 'a set of intervals is covered by one shot when they overlap, so sweep the endpoints in order' },
  { number: 1401, title: 'Circle and Rectangle Overlap', relation: 'similar_to', pattern: 'compare the squared distance from a circle centre to a shape with the squared radius, without taking square roots' },
];

export const template = {
  category: 'Geometry',
  pattern: 'Candidate centres from point pairs',
  templateName: 'candidate-centres-from-pairs',
  title: 'Circle covering the most points',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Radius', text: 'A larger radius makes more centres feasible, so the pair distance test uses 2r as the limit and the candidate centres move accordingly.' },
    { name: 'Tolerance', text: 'Distances are compared with a small epsilon, because the two centres of a pair are computed with square roots and may fall just outside a boundary.' },
    { name: 'Point count', text: 'With many points the pair step is the bottleneck; the same candidates can be counted with a spatial grid instead of checking every dart.' },
  ],
  patterns: [
    { name: 'Slide until it touches', text: 'Any covering circle can be moved until one point lies on its edge, then turned until a second point does; the best circle always has such a pair.' },
    { name: 'Count from each candidate', text: 'Each candidate centre is checked against every point with the squared distance, so the count is exact for that centre.' },
    { name: 'Keep the best count', text: 'The answer is the largest count over all candidates, including the single-point centres.' },
  ],
};
