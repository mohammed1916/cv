// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'XOR of all values',
  templateName: 'problem2683-main',
  title: 'Neighboring Bitwise XOR',
  similarProblems: [
    { number: 1720, title: 'Decode XORed Array', relation: 'similar_to', pattern: 'rebuild a hidden array from xor of neighbours' },
    { number: 136, title: 'Single Number', relation: 'similar_to', pattern: 'xor of all values cancels equal pairs' },
  ],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'The answer exists exactly when the XOR of the derived array is zero.' },
    { name: 'Non-circular version', text: 'If the last value does not wrap to the first, every derived array has a solution, so no check is needed.' },
  ],
  patterns: [
    { name: 'XOR of all values', text: 'The answer exists exactly when the XOR of the derived array is zero.' },
    { name: 'Each original bit twice', text: 'In the circle every original bit appears in two derived values, so it cancels in the total.' },
  ],
};
