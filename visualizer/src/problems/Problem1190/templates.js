// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

const SIMILAR = [
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'stack with segment reversal' },
  { number: 394, title: 'Decode String', relation: 'similar_to', pattern: 'stack with segment reversal' },
  { number: 1249, title: 'Minimum Remove to Make Valid Parentheses', relation: 'similar_to', pattern: 'stack with segment reversal' },
];

export const template = {
  category: 'Stack',
  pattern: 'Stack with segment reversal',
  templateName: 'stack-reverse-segment',
  title: 'Reverse Substrings Between Each Pair of Parentheses',
  similarProblems: SIMILAR,
  code: SOLUTION,
  commonChanges: [
    { name: 'Output', text: 'Keep brackets or remove them.' },
    { name: 'Efficient', text: 'Use a jump-over pass instead of repeated reversal.' },
  ],
  patterns: [
    { name: 'Stack of chars', text: 'Pop until the opening bracket.' },
    { name: 'Reverse then push back', text: 'Return reversed content to the stack.' },
  ],
};
