import { meta } from './meta';
import { python } from './algorithm';

const SIMILAR = [
  { number: 412, title: 'Fizz Buzz', relation: 'general_pattern', pattern: 'combine two independent tests into one label' },
];

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'More categories', text: 'Adding another class means adding another test and extending the label rules.' },
    { name: 'Different thresholds', text: 'Only the limits in the bulky and heavy tests change.' },
  ],
  patterns: [
    { name: 'Two tests', text: 'Test bulky and heavy separately, then combine them into one label.' },
    { name: 'Order matters', text: 'Check the case with both properties first so it is not mislabelled.' },
  ],
};
