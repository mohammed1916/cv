// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { meta } from './meta';
import { python } from './algorithm';


export const template = {
  category: 'Digit DP',
  pattern: 'Count zero-free numbers up to n',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 357, title: 'Count Numbers with Unique Digits', relation: 'similar_to', pattern: 'count numbers digit by digit with a digit rule' },
    { number: 233, title: 'Number of Digit One', relation: 'similar_to', pattern: 'count numbers up to a bound by digit position' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other forbidden digit', text: 'Change the number of allowed digits per position, from 9 to the new count.' },
    { name: 'Range query', text: 'Subtract the count up to a-1 from the count up to b.' },
  ],
  patterns: [
    { name: 'Count by length', text: 'Zero-free numbers of a given length number 9 to that power.' },
    { name: 'Edge case', text: 'The number n itself is included only if it has no zero digit.' },
  ],
};
