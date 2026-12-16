import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'similar_to', pattern: 'walk through the LCA' },
    { number: 1483, title: 'Kth Ancestor of a Tree Node', relation: 'similar_to', pattern: 'move up a tree' },
  ],
  code: python,
  commonChanges: [
    { name: 'Largest weight', text: 'Use the half-weight rule from the other end for the other median.' },
    { name: 'Binary lifting', text: 'Binary lifting finds the node faster for many queries.' },
    { name: 'Equal weights', text: 'With equal weights the answer is the middle node.' },
  ],
  patterns: [
    { name: 'Find the path', text: 'Build the path between the two nodes through their common ancestor.' },
    { name: 'Stop at half', text: 'Stop at the first node where the total reaches half.' },
  ],
};
