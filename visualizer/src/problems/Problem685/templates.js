// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Two parents then cycle check.
import { python } from './algorithm';

const SIMILAR = [
  { number: 684, title: 'Redundant Connection', relation: 'variation_of', pattern: 'the undirected form of this problem' },
  { number: 261, title: 'Graph Valid Tree', relation: 'similar_to', pattern: 'checks tree shape with union-find' },
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'groups nodes with union-find' },
];

export const template = {
  category: 'Union-Find',
  pattern: 'Two parents then cycle check',
  templateName: 'two-parents-union-find',
  title: 'Redundant Connection II',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Undirected', text: 'Without direction, only the cycle check is needed.' },
    { name: 'Return both', text: 'Return both candidate edges instead of picking one.' },
  ],
  patterns: [
    { name: 'Find a double parent', text: 'A tree has at most one parent per node.' },
    { name: 'Skip and test', text: 'Skip one candidate and test whether a cycle remains.' },
  ],
};
