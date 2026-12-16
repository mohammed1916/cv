import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 3524, title: 'Find X Value of Array I', relation: 'similar_to', pattern: 'same product rule without updates' },
    { number: 307, title: 'Range Sum Query - Mutable', relation: 'similar_to', pattern: 'point updates with range answers' },
  ],
  code: python,
  commonChanges: [
    { name: 'No updates', text: 'Without updates, a prefix table of remainder counts answers each query.' },
    { name: 'Different k', text: 'k decides the table width; each node stores counts for every remainder.' },
    { name: 'Range query', text: 'Merge segment nodes from left to right so the product carries forward.' },
  ],
  patterns: [
    { name: 'Remainder counts', text: 'Each segment stores its product mod k and how many suffixes end with each remainder.' },
    { name: 'Merge', text: 'Combine two segments by carrying the left product into the right counts.' },
  ],
};
