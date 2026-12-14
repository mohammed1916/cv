// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a stack of saved prefixes: an opening bracket saves the text so far, a closing bracket expands the inner text into the saved prefix.
import { python } from './algorithm';

const SIMILAR = [
  { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'a stack of open items, matched when a closing item arrives' },
  { number: 224, title: 'Basic Calculator', relation: 'variation_of', pattern: 'saves the running result before a bracket, then restores it at the close' },
  { number: 726, title: 'Number of Atoms', relation: 'similar_to', pattern: 'a stack of counts for nested groups, multiplied out when the group closes' },
];

export const template = {
  category: 'Stacks',
  pattern: 'Stack of saved prefixes',
  templateName: 'stack-saved-prefix-expand',
  title: 'Decode string',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other delimiters', text: 'Change the open and close tests to other brackets; the stack discipline stays the same.' },
    { name: 'Count sizes only', text: 'Track the length of each saved prefix instead of its text, when only the length of the answer is needed.' },
    { name: 'Nested calculation', text: 'Replace the repetition with a different operation on the inner value, keeping the same saved state.' },
  ],
  patterns: [
    { name: 'Save before nesting', text: 'Each opening bracket saves what came before, so the inner text can be built on its own.' },
    { name: 'Restore at the close', text: 'A closing bracket restores the saved prefix and adds the repeated inner text.' },
    { name: 'Output-sized work', text: 'Each output character is written a bounded number of times, so the work follows the output length.' },
  ],
};
