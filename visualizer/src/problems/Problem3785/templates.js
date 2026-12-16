// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Greedy',
  pattern: 'Count conflicts and pair swaps',
  templateName: 'problem3785-main',
  title: 'Minimum Swaps to Avoid Forbidden Values',
  similarProblems: [
    { number: 1247, title: 'Minimum Swaps to Make Strings Equal', relation: 'similar_to', pattern: 'pair mismatches to swap them directly' },
    { number: 765, title: 'Couples Holding Hands', relation: 'similar_to', pattern: 'count the minimum swaps to fix positions' },
  ],
  code: python,
  commonChanges: [
    { name: 'Swap only neighbours', text: 'If only adjacent swaps are allowed, count inversions instead of conflicts.' },
    { name: 'Impossible case', text: 'Return -1 when a value appears too often to be placed anywhere else.' },
  ],
  patterns: [
    { name: 'Conflicts first', text: 'Count the positions that hold their forbidden value.' },
    { name: 'Pair swaps', text: 'Two conflicting positions fix each other with one swap, or a spare position helps a leftover one.' },
  ],
};
