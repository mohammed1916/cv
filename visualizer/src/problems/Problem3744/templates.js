// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Walk the blocks',
  templateName: 'approach-walk-the-blocks',
  title: 'Find Kth Character in Expanded String',
  similarProblems: [
    { number: 880, title: 'Decoded String at Index', relation: 'similar_to', pattern: 'find a character without building the full string' },
    { number: 394, title: 'Decode String', relation: 'similar_to', pattern: 'expand repeated blocks' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Large repeats', text: 'Use the block length arithmetic instead of copying the repeated text.' },
    { name: 'Reverse walk', text: 'Work backwards from the target index with a modulo if blocks nest.' },
  ],
  patterns: [
    { name: 'Skip whole blocks', text: 'Subtract each block length from k until the block holding the target is found.' },
    { name: 'Edge case', text: 'An index beyond the total length has no character.' },
  ],
};
