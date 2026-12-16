// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Rejection sampling.
import { python } from './algorithm';

const SIMILAR = [
  { number: 478, title: 'Generate Random Point in a Circle', relation: 'similar_to', pattern: 'rejects samples that fall outside the target shape' },
  { number: 528, title: 'Random Pick with Weight', relation: 'similar_to', pattern: 'builds a fair pick from a different source of randomness' },
  { number: 384, title: 'Shuffle an Array', relation: 'similar_to', pattern: 'needs every outcome to be equally likely' },
];

export const template = {
  category: 'Probability',
  pattern: 'Rejection sampling',
  templateName: 'rejection-sampling-grid',
  title: 'Implement Rand10() Using Rand7()',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other range', text: 'Use a different source or target range and recompute the largest accepted multiple.' },
    { name: 'Reuse rejects', text: 'Reuse the leftover values of a rejected draw to cut the number of calls.' },
  ],
  patterns: [
    { name: 'Uniform grid', text: 'Two fair draws make a grid of equally likely cells.' },
    { name: 'Reject the remainder', text: 'Throw away the cells that do not divide evenly into the target range.' },
  ],
};
