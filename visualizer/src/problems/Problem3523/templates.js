// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Array',
  pattern: 'Monotonic stack',
  templateName: 'problem3523-main',
  title: 'Make Array Non-decreasing',
  similarProblems: [
    { number: 665, title: 'Non-decreasing Array', relation: 'similar_to', pattern: 'fix the order with neighbour checks' },
    { number: 739, title: 'Daily Temperatures', relation: 'similar_to', pattern: 'monotonic stack' },
  ],
  code: python,
  commonChanges: [
    { name: 'Minimum merges', text: 'Count the merges instead of the final size.' },
    { name: 'Merge to minimum', text: 'If merged segments take the minimum, flip the stack comparison.' },
    { name: 'Return array', text: 'Return the merged values instead of the count.' },
  ],
  patterns: [
    { name: 'Monotonic stack', text: 'Keep a stack of merged values and merge while the top is larger than the next.' },
  ],
};
