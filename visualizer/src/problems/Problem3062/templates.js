// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Linked List',
  pattern: 'Pairwise scan',
  templateName: 'approach-pairwise-scan',
  title: 'Winner of the Linked List Game',
  similarProblems: [
    { number: 24, title: 'Swap Nodes in Pairs', relation: 'similar_to', pattern: 'walk a linked list two nodes at a time' },
    { number: 2058, title: 'Find the Minimum and Maximum Number of Nodes Between Critical Points', relation: 'similar_to', pattern: 'compare neighbouring nodes in one pass' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Tie rule', text: 'Decide who gets the point when the two values are equal.' },
    { name: 'Triples', text: 'Grouping by three nodes needs a different comparison but the same walk.' },
  ],
  patterns: [
    { name: 'Step by two', text: 'Move the pointer two nodes at a time.' },
    { name: 'Tally points', text: 'Add one to the team whose node holds the larger value.' },
  ],
};
