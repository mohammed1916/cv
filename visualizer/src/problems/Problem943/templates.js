// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'String',
  pattern: 'Bitmask DP over word order',
  templateName: 'problem943-main',
  title: 'Find the Shortest Superstring',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Compute the overlap between words and combine subsets with bitmask DP to find the cheapest order.' },
  ],
  patterns: [
    { name: 'Bitmask DP over word order', text: 'Compute the overlap between words and combine subsets with bitmask DP to find the cheapest order.' },
  ],
};
