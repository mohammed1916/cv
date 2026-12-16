// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are nearby problems that use the same kind of method; changes show how the method moves when the rule moves.
import { python } from './algorithm';

export const template = {
  category: "Array",
  pattern: "Sort then scan with a blocker",
  templateName: "find-the-number-of-ways-to-place-people-ii",
  title: "Find the Number of Ways to Place People II",
  similarProblems: [
    { number: 3025, title: 'Find the Number of Ways to Place People I', relation: 'variation_of', pattern: 'same rule on small inputs, solved by trying every triple' },
    { number: 354, title: 'Russian Doll Envelopes', relation: 'similar_to', pattern: 'sort on one axis, then scan the other with a running bound' },
  ],
  code: python,
  commonChanges: [
    { name: 'Tie order', text: 'Equal columns must be ordered by row descending so a blocker is never missed.' },
    { name: 'Reverse corner', text: 'Counting lower-left instead of lower-right flips the sort direction.' },
  ],
  patterns: [
    { name: 'Sort by column', text: 'Sorting lets each upper-left point look only at points to its right.' },
    { name: 'Running blocker', text: 'Keep the highest row seen below the point; a candidate counts only if it rises above that bound.' },
  ],
};
