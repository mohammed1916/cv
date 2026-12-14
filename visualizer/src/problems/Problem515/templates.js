// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template walks the tree one row at a time and keeps the largest value of each row.
import { python } from './algorithm';

const SIMILAR = [
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'the same row-by-row walk, with the row fixed when it starts' },
  { number: 199, title: 'Binary Tree Right Side View', relation: 'similar_to', pattern: 'keeps one value per row from the same level walk' },
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'counts the rows that the same walk visits' },
];

export const template = {
  category: 'Trees',
  pattern: 'Level-order maxima',
  templateName: 'tree-level-maxima',
  title: 'Find largest value in each tree row',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Minimum per row', text: 'Keep the smallest value instead of the largest by changing the comparison.' },
    { name: 'Average per row', text: 'Keep the sum and count for each row, then divide at the end of the row.' },
    { name: 'Depth-first', text: 'Keep one maximum per depth in an array while walking depth-first; the answer is the same.' },
  ],
  patterns: [
    { name: 'Fix the row size first', text: 'The row size is read when the row starts, so children added during the row belong to the next row.' },
    { name: 'One maximum per row', text: 'Each row needs only its running maximum, not every value.' },
    { name: 'Each node once', text: 'Every node is dequeued once, so the walk is linear.' },
  ],
};
