// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: 'Stack',
  pattern: 'Stack cancellation of adjacent pairs',
  templateName: 'stack-adjacent-cancel',
  title: 'Resulting String After Adjacent Removals',
  similarProblems: [
    { number: 1047, title: 'Remove All Adjacent Duplicates In String', relation: 'similar_to', pattern: 'pop the top when the new letter cancels it' },
    { number: 20, title: 'Valid Parentheses', relation: 'similar_to', pattern: 'push openers and pop when a closer matches the top' },
    { number: 1209, title: 'Remove All Adjacent Duplicates in String II', relation: 'similar_to', pattern: 'stack entries that carry a count' },
  ],
  code: python,
  commonChanges: [
    { name: 'Cancel rule', text: 'Change the test between the top and the new letter; the push and pop shape stays the same.' },
    { name: 'Wrap-around', text: 'Treat a and z as neighbours by also accepting a distance of 25.' },
    { name: 'Counted removal', text: 'To remove runs of k, store a count with each stack entry.' },
  ],
  patterns: [
    { name: 'Stack as the survivors', text: 'The stack always holds the letters that have not been removed so far.' },
    { name: 'Leftmost-first equivalence', text: 'Cancelling the moment a pair forms gives the same result as removing the leftmost pair each time.' },
    { name: 'Empty stack', text: 'Check the stack is non-empty before reading the top.' },
  ],
};
