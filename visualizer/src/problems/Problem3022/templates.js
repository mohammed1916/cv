// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Greedy bits with merge count',
  templateName: 'approach-greedy-bits-with-merge-count',
  title: 'Minimize OR of Remaining Elements Using Operations',
  similarProblems: [
    { number: 421, title: 'Maximum XOR of Two Numbers in an Array', relation: 'similar_to', pattern: 'decide the answer one bit at a time from the top' },
    { number: 2871, title: 'Split Array Into Maximum Number of Subarrays', relation: 'similar_to', pattern: 'segments judged by their bitwise AND' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Merge operator', text: 'Merging with OR or XOR instead of AND changes which segments keep a bit cleared.' },
    { name: 'Merge budget', text: 'A larger or smaller k only moves the point where a bit can no longer be cleared.' },
  ],
  patterns: [
    { name: 'Top-down bits', text: 'Try to clear the highest bit first; keep the clear only if the budget still holds.' },
    { name: 'Segment test', text: 'A segment is fine when its AND has no bit outside the candidate mask.' },
    { name: 'Count merges', text: 'Merges needed equal the length minus the most segments that fit.' },
  ],
};
