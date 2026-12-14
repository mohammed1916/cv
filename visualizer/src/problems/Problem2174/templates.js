// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a breadth-first search over bitmask states: each state records which rows and columns are cleared.
import { python } from './algorithm';

const SIMILAR = [
  { number: 847, title: 'Shortest Path Visiting All Nodes', relation: 'similar_to', pattern: 'a bitmask of visited items, with a breadth-first level per operation' },
  { number: 1368, title: 'Minimum Cost to Make at Least One Valid Path in a Grid', relation: 'similar_to', pattern: 'a grid search whose states are cells, with the cost of each move tracked' },
];

export const template = {
  category: 'Bitmask BFS',
  pattern: 'Cleared rows and columns as a bitmask',
  templateName: 'bitmask-clear-bfs',
  title: 'Fewest clears to empty a grid',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different operation', text: 'Change the allowed operation; the state stays the same, and the transition changes.' },
    { name: 'Larger grid', text: 'The state count grows with the rows plus the columns, so the bound on size sets the cost.' },
    { name: 'Return value', text: 'Return the sequence of operations, by recording the parent state of each visited state.' },
  ],
  patterns: [
    { name: 'State is the set cleared', text: 'The grid after a set of operations depends only on which rows and columns were cleared, not on their order.' },
    { name: 'Level is the operation count', text: 'Breadth-first order makes the first time a state is reached its fewest operations.' },
    { name: 'Stop at the first full clear', text: 'The search ends at the first state where no ones remain.' },
  ],
};
