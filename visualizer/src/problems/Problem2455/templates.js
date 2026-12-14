// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template filters the values in one pass, adding the even multiples of three and counting them, then divides with floor.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1480, title: 'Running Sum of 1d Array', relation: 'similar_to', pattern: 'a single pass over values' },
  { number: 485, title: 'Max Consecutive Ones', relation: 'similar_to', pattern: 'a running count over values' },
  { number: 1295, title: 'Find Numbers with Even Number of Digits', relation: 'similar_to', pattern: 'filters values by a property' },
];

export const template = {
  category: 'Filtering and averages',
  pattern: 'Filter, then average with floor',
  templateName: 'filter-sum-count-average',
  title: 'Average value of even numbers divisible by three',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Other divisor', text: 'Change the divisor in the filter.' },
    { name: 'Round up', text: 'Use a ceiling division.' },
    { name: 'Empty', text: 'Return zero when nothing matches.' },
  ],
  patterns: [
    { name: 'Filter then sum', text: 'Only matching values enter the sum and the count.' },
    { name: 'Floor division', text: 'The average is rounded down.' },
    { name: 'One pass', text: 'The values are read once.' },
  ],
};
