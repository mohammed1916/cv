// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a single pass over gaps; each gap above the limit adds rungs by a ceiling division.
import { python } from './algorithm';

const SIMILAR = [
  { number: 55, title: 'Jump Game', relation: 'similar_to', pattern: 'reach a target by steps of bounded size' },
  { number: 45, title: 'Jump Game II', relation: 'similar_to', pattern: 'count the steps needed to reach the end' },
  { number: 134, title: 'Gas Station', relation: 'similar_to', pattern: 'a greedy walk over gaps' },
];

export const template = {
  category: 'Greedy',
  pattern: 'Gaps between steps',
  templateName: 'gap-greedy-steps',
  title: 'Add minimum number of rungs',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other step limit', text: 'Change the maximum gap that can be climbed.' },
    { name: 'Count of gaps', text: 'Count each gap that is too large.' },
    { name: 'Start position', text: 'Begin from a given position.' },
  ],
  patterns: [
    { name: 'Gap over the limit', text: 'A gap larger than the limit needs extra rungs.' },
    { name: 'Ceiling of the division', text: 'The number of extra rungs is the ceiling of the gap over the limit minus one.' },
    { name: 'One pass', text: 'Each gap is checked once.' },
  ],
};
