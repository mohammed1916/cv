// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template walks from each leading digit, moving to a neighbouring digit at each step, and counts the walks that stay in range.
import { python } from './algorithm';

const SIMILAR = [
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'counts digit patterns place by place' },
  { number: 357, title: 'Count Numbers with Unique Digits', relation: 'similar_to', pattern: 'counts numbers by the digits used so far' },
  { number: 2376, title: 'Count Special Integers', relation: 'similar_to', pattern: 'counts integers with a digit rule by walking the digit positions' },
];

export const template = {
  category: 'Digits and walks',
  pattern: 'Walks from each leading digit',
  templateName: 'digit-walks-from-start',
  title: 'Count stepping numbers',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different difference', text: 'Change the allowed difference between neighbouring digits; the walk is the same.' },
    { name: 'Counting lengths', text: 'Count walks of each length up to the limit with the same moves.' },
    { name: 'Range list', text: 'Return the stepping numbers themselves by listing the walks.' },
  ],
  patterns: [
    { name: 'Neighbours only', text: 'Each digit can only be followed by a digit one away, so the walk is short.' },
    { name: 'Start at each digit', text: 'Every leading digit starts its own walk, so each stepping number is counted once.' },
    { name: 'Range check', text: 'A walk is counted only if its value lies in the range.' },
  ],
};
