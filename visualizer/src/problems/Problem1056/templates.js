// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a digit rotation: map each digit, reverse the order, and compare with the original number.
import { python } from './algorithm';

const SIMILAR = [
  { number: 246, title: 'Strobogrammatic Number', relation: 'similar_to', pattern: 'digit pairs that map to digits when rotated' },
  { number: 247, title: 'Strobogrammatic Number II', relation: 'similar_to', pattern: 'a build of rotatable digit pairs' },
  { number: 1088, title: 'Confusing Number II', relation: 'variation_of', pattern: 'the same rotation rule counted over a range' },
];

export const template = {
  category: 'Math',
  pattern: 'Digit rotation check',
  templateName: 'digit-rotation-check',
  title: 'Confusing number',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Count in a range', text: 'Count confusing numbers up to a limit with a search over digits.' },
    { name: 'Other mapping', text: 'Change the digit map; the rotation check is the same.' },
    { name: 'Build instead', text: 'Build the rotated number and compare it with the original.' },
  ],
  patterns: [
    { name: 'Rotate each digit', text: 'Each digit maps to another digit, and the digits are read in reverse order.' },
    { name: 'Equal means not confusing', text: 'If the rotated number equals the original, the number is not confusing.' },
    { name: 'Zeros are allowed', text: 'Zero rotates to zero, so it can appear in the middle of a number.' },
  ],
};
