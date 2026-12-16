// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 692, title: 'Top K Frequent Words', relation: 'similar_to', pattern: 'group, order, count sequences' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'group, order, count sequences' },
  { number: 1396, title: 'Design Underground System', relation: 'similar_to', pattern: 'group, order, count sequences' },
];

export const template = {
  category: 'Hash Table',
  pattern: 'Group, order, count sequences',
  templateName: 'per-user-sequence-count',
  title: 'Analyze User Website Visit Pattern',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Sequence length', text: 'Change three to another length when generating combinations.' },
    { name: 'Tie rule', text: 'Replace the lexicographic tiebreak with another ordering.' },
  ],
  patterns: [
    { name: 'Group by user', text: 'Collect each user\'s visits before generating patterns.' },
    { name: 'Set per user', text: 'Use a set so a user counts once per pattern.' },
  ],
};
