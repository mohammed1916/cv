// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy budget fill: give everyone a minimum, then add the most eights the budget allows.

import { python } from './algorithm';

const SIMILAR = [
  { number: 135, title: 'Candy', relation: 'similar_to', pattern: 'give a base amount, then distribute the extras' },
  { number: 1103, title: 'Distribute Candies to People', relation: 'similar_to', pattern: 'distribute a total in rounds' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Minimum then fill',
  templateName: 'minimum-then-greedy-fill',
  title: 'Distribute money to maximum children',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Minimum per child', text: 'Change the minimum amount subtracted before the greedy fill.' },
    { name: 'Target value', text: 'Change the value that gets maximum counts, and adjust the remainder test to match.' },
  ],
  patterns: [
    { name: 'Reserve the minimum', text: 'Subtract each person minimum first, so the rest is free to distribute.' },
    { name: 'Edge cases at the boundary', text: 'Check the remainder that would leave a child one unit short.' },
  ],
};
