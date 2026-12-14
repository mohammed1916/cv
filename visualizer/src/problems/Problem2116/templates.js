// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a scan that tracks the range of possible open counts, with free brackets widening the range.
import { python } from './algorithm';

const SIMILAR = [
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'a balance count over open and close brackets' },
  { number: 921, title: 'Minimum Add to Make Parentheses Valid', relation: 'similar_to', pattern: 'counting brackets that need a partner' },
  { number: 1249, title: 'Minimum Remove to Make Valid Parentheses', relation: 'similar_to', pattern: 'a scan that decides which brackets are free' },
];

export const template = {
  category: 'Stack',
  pattern: 'Count of forced and free brackets',
  templateName: 'bracket-free-count',
  title: 'Check if a parentheses string can be valid',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other symbols', text: 'Change the symbols that can be flipped.' },
    { name: 'Count only', text: 'Return the count of forced brackets.' },
    { name: 'Stack version', text: 'Use a stack of open positions when positions matter.' },
  ],
  patterns: [
    { name: 'Forced positions', text: 'A locked closing bracket with no open before it is impossible to fix.' },
    { name: 'Balance range', text: 'Track the lowest and highest possible open count as the scan goes.' },
    { name: 'End at zero', text: 'The string is valid when zero is in the range at the end.' },
  ],
};
