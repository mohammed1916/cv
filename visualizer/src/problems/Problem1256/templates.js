// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a binary digit mapping: the number plus one is written in binary and the leading digit is removed.
import { python } from './algorithm';

const SIMILAR = [
  { number: 191, title: 'Number of 1 Bits', relation: 'similar_to', pattern: 'reading the binary digits of a number' },
  { number: 268, title: 'Missing Number', relation: 'similar_to', pattern: 'a numeric rule over a range of values' },
  { number: 393, title: 'UTF-8 Validation', relation: 'similar_to', pattern: 'a bit-pattern check over a sequence of bytes' },
];

export const template = {
  category: 'Math',
  pattern: 'Binary digit mapping',
  templateName: 'binary-digit-encoding',
  title: 'Encode number',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other base', text: 'Change the base; the digit reading stays the same.' },
    { name: 'Fixed width', text: 'Pad the binary form to a fixed width.' },
    { name: 'Reverse mapping', text: 'Decode the bit string back to the number.' },
  ],
  patterns: [
    { name: 'Binary form is the code', text: 'The encoding is the binary form of the number after an offset.' },
    { name: 'Read bits from the top', text: 'The highest bit is read first.' },
    { name: 'Constant work per bit', text: 'Each bit is produced in one step.' },
  ],
};
