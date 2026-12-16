// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Base conversion.
import { python } from './algorithm';

const SIMILAR = [
  { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'counts numbers by looking at their digits' },
  { number: 902, title: 'Numbers At Most N Given Digit Set', relation: 'similar_to', pattern: 'builds numbers from a limited digit set' },
  { number: 400, title: 'Nth Digit', relation: 'similar_to', pattern: 'finds the nth item in a digit-based sequence' },
];

export const template = {
  category: 'Math',
  pattern: 'Base conversion',
  templateName: 'base-nine-reading',
  title: 'Remove 9',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other banned digit', text: 'Banning a different digit needs a small remap of the base nine digits.' },
    { name: 'Count below', text: 'Count numbers without a 9 up to a limit by place value.' },
  ],
  patterns: [
    { name: 'Base nine', text: 'Numbers without a 9 use ten symbols minus one, so they act like base nine numbers.' },
    { name: 'Read as decimal', text: 'Read the base nine digits as a decimal number.' },
  ],
};
