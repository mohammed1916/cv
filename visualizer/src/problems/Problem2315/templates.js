// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template walks the string and toggles a flag at each bar, so an asterisk counts only when the flag is off.
import { python } from './algorithm';

const SIMILAR = [
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'a state that changes at each marker' },
  { number: 1021, title: 'Remove Outermost Parentheses', relation: 'similar_to', pattern: 'tracks the depth as the string is read' },
  { number: 1614, title: 'Maximum Nesting Depth of the Parentheses', relation: 'similar_to', pattern: 'a running count of open markers' },
];

export const template = {
  category: 'Strings',
  pattern: 'Toggle state at each marker',
  templateName: 'toggle-state-scan',
  title: 'Count asterisks outside bars',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other markers', text: 'Toggle on a different character.' },
    { name: 'Nested', text: 'Count depth instead of a flag.' },
    { name: 'Positions', text: 'Return the positions of the counted characters.' },
  ],
  patterns: [
    { name: 'Flag decides', text: 'The flag says whether the current character counts.' },
    { name: 'One pass', text: 'The string is read once.' },
    { name: 'Constant state', text: 'Only the flag and the count are stored.' },
  ],
};
