// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: 'Dynamic Programming',
  pattern: 'Surviving windows per query',
  templateName: 'two-ended-window-states',
  title: 'Maximum Number of Removal Queries That Can Be Processed I',
  similarProblems: [
    { number: 486, title: 'Predict the Winner', relation: 'similar_to', pattern: 'take from either end of an array, tracking which windows remain' },
    { number: 877, title: 'Stone Game', relation: 'similar_to', pattern: 'both ends are choices, so the live windows form the state' },
  ],
  code: python,
  commonChanges: [
    { name: 'Ends only', text: 'If skipping inside the array is not allowed, the state set collapses to a single window.' },
    { name: 'Threshold test', text: 'Changing the comparison against the query value changes which end values can serve it.' },
  ],
  patterns: [
    { name: 'One state per window', text: 'Each state is a window of nums still available; keep them all so no choice is lost.' },
    { name: 'Stop when empty', text: 'If no window can serve a query, the answer is the count so far.' },
  ],
};
