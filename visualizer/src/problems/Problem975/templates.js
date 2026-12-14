// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template computes, for every index, the next index reached by an odd jump and by an even jump, then fills a backward table.
import { python } from './algorithm';

const SIMILAR = [
  { number: 503, title: 'Next Greater Element II', relation: 'similar_to', pattern: 'a monotonic stack finds the next larger or smaller value for each index' },
  { number: 496, title: 'Next Greater Element I', relation: 'similar_to', pattern: 'the next larger value for each position, found with a stack' },
  { number: 1340, title: 'Jump Game V', relation: 'variation_of', pattern: 'a jump graph over indices, solved with a backward table' },
];

export const template = {
  category: 'Monotonic stack and dynamic programming',
  pattern: 'Next jumps with stacks and backward DP',
  templateName: 'next-jump-stack-backward-dp',
  title: 'Odd even jump',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different jump rule', text: 'Change which neighbour an odd or even jump picks; the stack for that rule is the only part that changes.' },
    { name: 'Count reachable', text: 'Count the starts that reach the end by summing the table, which is the answer here.' },
    { name: 'Forward search', text: 'Use a graph search from each start instead of the backward table, at higher cost.' },
  ],
  patterns: [
    { name: 'Next value by stack', text: 'A monotonic stack gives the next larger or smaller index for every position in one pass.' },
    { name: 'Backward fill', text: 'Filling the table from the right means each jump target is already known.' },
    { name: 'Two kinds of jump', text: 'Odd and even jumps use two different next-value rules, so two stacks are built.' },
  ],
};
