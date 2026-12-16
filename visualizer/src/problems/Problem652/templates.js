// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Serialize subtrees into a map.
import { python } from './algorithm';

const SIMILAR = [
  { number: 297, title: 'Serialize and Deserialize Binary Tree', relation: 'similar_to', pattern: 'writes a tree as text' },
  { number: 572, title: 'Subtree of Another Tree', relation: 'similar_to', pattern: 'compares subtree shapes' },
  { number: 100, title: 'Same Tree', relation: 'similar_to', pattern: 'tests whether two trees are equal' },
];

export const template = {
  category: 'Tree hashing',
  pattern: 'Serialize subtrees into a map',
  templateName: 'subtree-serialization-map',
  title: 'Find Duplicate Subtrees',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Id per shape', text: 'Give each shape a number to avoid long strings.' },
    { name: 'Report all', text: 'Return every node of a repeated shape, not just one root.' },
  ],
  patterns: [
    { name: 'Post-order', text: 'A node is serialized after both of its children.' },
    { name: 'Count by string', text: 'Equal strings mean equal subtrees.' },
  ],
};
