// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy: repeatedly take the smallest remaining value as the start of a run of consecutive values.
import { python } from './algorithm';

const SIMILAR = [
  { number: 846, title: 'Hand of Straights', relation: 'variation_of', pattern: 'the same consecutive-group rule with a group size' },
  { number: 659, title: 'Split Array into Consecutive Subsequences', relation: 'similar_to', pattern: 'greedy extension of groups in sorted order' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a count lookup over values' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Take runs from the smallest start',
  templateName: 'consecutive-groups-greedy',
  title: 'Divide array in sets of k consecutive numbers',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other group size', text: 'Change the group size; the greedy stays the same.' },
    { name: 'Count groups', text: 'Count the groups rather than return a yes or no.' },
    { name: 'Large values', text: 'Use a map of counts when the values are sparse.' },
  ],
  patterns: [
    { name: 'Smallest start first', text: 'The smallest remaining value must start a group.' },
    { name: 'Remove the run', text: 'The group is removed from the counts as it is formed.' },
    { name: 'Fail on a gap', text: 'If a needed value is missing, the answer is false.' },
  ],
};
