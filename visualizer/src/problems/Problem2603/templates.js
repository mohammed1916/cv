// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 310, title: 'Minimum Height Trees', relation: 'similar_to', pattern: 'peel leaves layer by layer' },
  { number: 802, title: 'Find Eventual Safe States', relation: 'general_pattern', pattern: 'strip nodes in rounds until none qualify' },
];

export const template = {
  category: 'Graph',
  pattern: 'Peel leaves without coins',
  templateName: 'problem2603-main',
  title: 'Collect Coins in a Tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More reach', text: 'If the coins could be collected from farther away, strip more layers of leaves.' },
    { name: 'Count edges not nodes', text: 'The answer counts edges that remain, times two.' },
  ],
  patterns: [
    { name: 'Remove coinless leaves', text: 'Peel leaves without coins repeatedly.' },
    { name: 'Peel two more layers', text: 'Strip two more layers of leaves, then two steps per remaining edge.' },
  ],
};
