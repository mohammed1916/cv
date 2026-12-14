// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template places each node at the middle of its column range and splits that range for its children, one row at a time.
import { python } from './algorithm';

const SIMILAR = [
  { number: 662, title: 'Maximum Width of Binary Tree', relation: 'similar_to', pattern: 'gives each node a column position from its parent, as the halving does' },
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'places nodes one level at a time' },
  { number: 199, title: 'Binary Tree Right Side View', relation: 'similar_to', pattern: 'uses the same row-by-row walk over the tree' },
];

export const template = {
  category: 'Trees',
  pattern: 'Column halving layout',
  templateName: 'tree-column-halving-layout',
  title: 'Print binary tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different spacing', text: 'Change the row and column counts, keeping the halving of each column range.' },
    { name: 'Padded cells', text: 'Fill the empty cells with a marker instead of a blank.' },
    { name: 'Depth-first placement', text: 'Place the nodes recursively with the same column ranges; the layout is unchanged.' },
  ],
  patterns: [
    { name: 'Centre between parents', text: 'A child sits at the middle of its parent range, so the layout is symmetric.' },
    { name: 'Halve the range', text: 'Each level halves the column range, so the grid width depends on the height.' },
    { name: 'Row by row', text: 'Placing one row at a time keeps each node at a fixed position.' },
  ],
};
