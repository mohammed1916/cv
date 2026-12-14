// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a stack of pending digits, and pops them out whenever the pattern asks for a smaller digit.
import { python } from './algorithm';

const SIMILAR = [
  { number: 402, title: 'Remove K Digits', relation: 'similar_to', pattern: 'a stack of digits that pops when a smaller digit arrives' },
  { number: 739, title: 'Daily Temperatures', relation: 'similar_to', pattern: 'a stack of waiting positions' },
  { number: 496, title: 'Next Greater Element I', relation: 'similar_to', pattern: 'a monotonic stack' },
];

export const template = {
  category: 'Greedy with a stack',
  pattern: 'Stack of pending digits',
  templateName: 'stack-pending-digits',
  title: 'Smallest number from a pattern',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Largest', text: 'Reverse the comparison to build the largest number.' },
    { name: 'Other symbols', text: 'Change the symbols that trigger pops.' },
    { name: 'Lexicographic', text: 'Keep the same stack with a different digit order.' },
  ],
  patterns: [
    { name: 'Pending run', text: 'A run of increases waits on the stack.' },
    { name: 'Pop on the boundary', text: 'The stack is emptied when a new smaller digit arrives.' },
    { name: 'Each digit once', text: 'Each digit is pushed and popped once.' },
  ],
};
