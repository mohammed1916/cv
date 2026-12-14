// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a max heap of counts: take the most frequent symbol that differs from the last one placed.
import { python } from './algorithm';

const SIMILAR = [
  { number: 767, title: 'Reorganize String', relation: 'variation_of', pattern: 'the same most-frequent-first rule, applied to letters instead of barcodes' },
  { number: 621, title: 'Task Scheduler', relation: 'similar_to', pattern: 'the most frequent task sets the schedule length, and cooldown gaps are filled with the rest' },
  { number: 358, title: 'Rearrange String k Distance Apart', relation: 'similar_to', pattern: 'a heap of counts with a cooldown queue, so a symbol is reused only after k places' },
];

export const template = {
  category: 'Greedy with Heap',
  pattern: 'Most frequent first, not the last placed',
  templateName: 'heap-no-adjacent',
  title: 'Arrange items with no neighbours equal',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Distance k', text: 'Hold a used symbol back for k places; the heap is the same, with a waiting queue added.' },
    { name: 'Return value', text: 'Return the arrangement, or only whether one exists; the greedy order is the same.' },
    { name: 'Tie rule', text: 'Break equal counts by value, so the output is stable and easy to check.' },
  ],
  patterns: [
    { name: 'Largest count first', text: 'The symbol with the most copies is the hardest to place, so it is placed while the choice is still free.' },
    { name: 'Skip only the last symbol', text: 'Only the symbol just placed is blocked, so the heap pops the next best and puts the blocked one back.' },
    { name: 'Feasibility is the top count', text: 'If the top count is more than half plus one, no arrangement exists; the heap shows that case directly.' },
  ],
};
