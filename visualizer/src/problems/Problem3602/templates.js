// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Minimal template: the similar problems, changes and patterns still need to be written for this problem.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Math',
  pattern: 'Convert each part',
  templateName: 'approach-convert-each-part',
  title: 'Hexadecimal and Hexatrigesimal Conversion',
  similarProblems: [
    { number: 504, title: 'Base 7', relation: 'similar_to', pattern: 'repeated division' },
    { number: 405, title: 'Convert a Number to Hexadecimal', relation: 'similar_to', pattern: 'digit conversion' },
    { number: 168, title: 'Excel Sheet Column Title', relation: 'similar_to', pattern: 'base conversion with letters' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Other base', text: 'Change the base and the digit table.' },
    { name: 'Negative numbers', text: 'Handle the sign separately.' },
    { name: 'Zero', text: 'Return "0" for zero.' },
  ],
  patterns: [],
};
