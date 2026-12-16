// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Binary search on operations',
  templateName: 'approach-binary-search-on-operations',
  title: 'Minimum Operations to Make Numbers Non-positive',
  similarProblems: [
    { number: 875, title: 'Koko Eating Bananas', relation: 'similar_to', pattern: 'binary search on the answer, checking if a count of actions is enough' },
    { number: 1011, title: 'Capacity To Ship Packages Within D Days', relation: 'similar_to', pattern: 'binary search a feasible budget with a greedy check' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Shared damage', text: 'If the shared loss per round changes, the amount each value still needs after k rounds changes with it.' },
    { name: 'Pick budget', text: 'If only a limited number of picks is allowed per round, compare the needed picks with that cap instead of k.' },
  ],
  patterns: [
    { name: 'Search the count', text: 'Feasibility only improves as k grows, so binary search the smallest k that works.' },
    { name: 'Needed picks', text: 'For a guess k, each value still positive after the shared loss needs a ceiling-division number of picks.' },
    { name: 'Edge cases', text: 'Values already covered by the shared loss need no picks, and k=0 works only if all are non-positive.' },
  ],
};
