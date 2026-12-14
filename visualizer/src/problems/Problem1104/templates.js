// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template maps a label to its row and undoes the zigzag, so the parent of any label follows the ordinary halving rule.
import { python } from './algorithm';

const SIMILAR = [
  { number: 662, title: 'Maximum Width of Binary Tree', relation: 'similar_to', pattern: 'node positions by level index' },
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'walk the tree one level at a time' },
  { number: 199, title: 'Binary Tree Right Side View', relation: 'similar_to', pattern: 'level-by-level positions in the tree' },
];

export const template = {
  category: 'Math',
  pattern: 'Level index mapping',
  templateName: 'level-index-mapping',
  title: 'Path in zigzag labelled binary tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Plain label', text: 'Without the zigzag, the parent of label x is x divided by two, rounded down.' },
    { name: 'Reverse each row', text: 'Flip the position inside the row, then apply the plain rule and flip again.' },
    { name: 'Walk up', text: 'Repeat the parent step until the root is reached, then reverse the list.' },
  ],
  patterns: [
    { name: 'Row from the label', text: 'The row of a label is the position of its leading bit.' },
    { name: 'Mirror in odd rows', text: 'Odd rows are numbered in reverse, so the position is mirrored inside the row.' },
    { name: 'Parent rule', text: 'After undoing the zigzag, the parent is the halved position mapped back.' },
  ],
};
