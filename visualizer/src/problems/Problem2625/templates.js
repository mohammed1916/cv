import { meta } from './meta';
import { python } from './algorithm';

const SIMILAR = [
  { number: 341, title: 'Flatten Nested List Iterator', relation: 'similar_to', pattern: 'walk nested lists, emitting leaves in order' },
  { number: 339, title: 'Nested List Weight Sum', relation: 'similar_to', pattern: 'recursion with a depth counter' },
];

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Depth zero', text: 'With depth 0, the array is returned as is.' },
    { name: 'Flatten everything', text: 'Without a depth limit, recurse into every nested list.' },
  ],
  patterns: [
    { name: 'Open while depth remains', text: 'Open a nested list only while the depth allows.' },
    { name: 'Keep order', text: 'Append values in the order they are met.' },
  ],
};
