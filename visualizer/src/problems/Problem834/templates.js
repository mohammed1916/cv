// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is two passes on a tree: a bottom-up merge of subtree data, then a top-down shift of the answer across each edge.
import { python } from './algorithm';

const SIMILAR = [
  { number: 310, title: 'Minimum Height Trees', relation: 'similar_to', pattern: 'the tree is trimmed from the leaves inward, which uses the same degree and neighbour bookkeeping' },
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'a subtree reports its depth upward, and the parent combines two child depths' },
  { number: 1245, title: 'Tree Diameter', relation: 'variation_of', pattern: 'a rooted or unrooted tree is measured by its longest path, found with two passes' },
];

export const template = {
  category: 'Tree DP',
  pattern: 'Two passes: gather up, then shift down',
  templateName: 'reroot-two-pass',
  title: 'Answer for every node of a tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different distance measure', text: 'Replace the distance sum with a maximum, a count, or a product; the shift step changes with it.' },
    { name: 'Weighted edges', text: 'Each shift across an edge uses that edge weight instead of 1.' },
    { name: 'Return value', text: 'Return only the answer for one node, but keep both passes: the one node still needs the whole tree.' },
  ],
  patterns: [
    { name: 'Gather, then give back', text: 'The first pass collects what lies below each node; the second pass gives each child what lies above it.' },
    { name: 'Shift across one edge', text: 'Moving the root across an edge changes only the nodes on the two sides, so one subtraction and one addition update the answer.' },
    { name: 'Each edge is used twice', text: 'Each edge is crossed once down and once up, which keeps the total work linear.' },
  ],
};
