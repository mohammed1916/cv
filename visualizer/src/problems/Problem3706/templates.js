// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { meta } from './meta';
import { python } from './algorithm';


export const template = {
  category: 'Array',
  pattern: 'Earliest unequal partner',
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 1855, title: 'Maximum Distance Between a Pair of Values', relation: 'similar_to', pattern: 'widest gap between two positions under a rule' },
    { number: 2078, title: 'Two Furthest Houses With Different Colors', relation: 'similar_to', pattern: 'furthest pair with different values' },
  ],
  code: python,
  commonChanges: [
    { name: 'Closest instead', text: 'To find the nearest unequal pair, compare each item with its neighbours.' },
    { name: 'Allow equal', text: 'If equal items are allowed, the answer becomes the last index minus the first.' },
  ],
  patterns: [
    { name: 'Compare with the ends', text: 'The best pair always involves the first or last word, so test each against the far end.' },
    { name: 'Edge case', text: 'If all words are equal, no pair exists.' },
  ],
};
