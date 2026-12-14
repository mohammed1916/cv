// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template uses a stack with remaining-letter counts: a letter is popped when no smaller letter is still to come.
import { python } from './algorithm';

const SIMILAR = [
  { number: 402, title: 'Remove K Digits', relation: 'similar_to', pattern: 'a monotone stack pops larger letters when a smaller one arrives' },
  { number: 316, title: 'Remove Duplicate Letters', relation: 'similar_to', pattern: 'a stack with the last-occurrence rule decides which letter to keep' },
  { number: 1081, title: 'Smallest Subsequence of Distinct Characters', relation: 'variation_of', pattern: 'the same stack pop rule, with a count of letters still unread' },
];

export const template = {
  category: 'Monotone Stack',
  pattern: 'Pop when no smaller letter can come later',
  templateName: 'monotone-stack-remaining-counts',
  title: 'Smallest string from a stack',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Digits instead of letters', text: 'The same comparison works on digits; only the removal count changes.' },
    { name: 'Distinct letters only', text: 'Add a seen set so each letter is printed once.' },
    { name: 'Return value', text: 'Return the stack contents instead of the printed paper.' },
  ],
  patterns: [
    { name: 'Remaining counts decide', text: 'The count of each letter still in the input says whether a smaller letter can still come.' },
    { name: 'Stack keeps the pending', text: 'Letters that wait on the stack are those that a smaller later letter might still beat.' },
    { name: 'Print is final', text: 'Once a letter is printed it is never revised, so the rule must be safe at the moment it fires.' },
  ],
};
