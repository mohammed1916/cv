// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Memoized search over remaining needs.
import { python } from './algorithm';

const SIMILAR = [
  { number: 322, title: 'Coin Change', relation: 'similar_to', pattern: 'finds a minimum cost by trying each option' },
  { number: 518, title: 'Coin Change II', relation: 'similar_to', pattern: 'counts ways over a set of options' },
  { number: 698, title: 'Partition to K Equal Sum Subsets', relation: 'similar_to', pattern: 'searches with a state that shrinks each step' },
];

export const template = {
  category: 'DP with memo',
  pattern: 'Memoized search over remaining needs',
  templateName: 'memo-over-needs',
  title: 'Shopping Offers',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Limit use', text: 'Allow each offer only once by adding it to the state.' },
    { name: 'Bottom-up', text: 'Fill a table over every need tuple instead of recursing.' },
  ],
  patterns: [
    { name: 'State is the needs', text: 'The remaining needs vector fully describes the subproblem.' },
    { name: 'List price fallback', text: 'Buying everything at list price is always one choice.' },
  ],
};
