// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template walks the tree level by level, collecting each odd level's values and writing them back in reverse.
import { python } from './algorithm';

const SIMILAR = [
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'a level-by-level walk' },
  { number: 199, title: 'Binary Tree Right Side View', relation: 'similar_to', pattern: 'one value per level' },
  { number: 637, title: 'Average of Levels in Binary Tree', relation: 'similar_to', pattern: 'a value per level from the same walk' },
];

export const template = {
  category: 'Trees',
  pattern: 'Level walk with reversal',
  templateName: 'level-walk-reverse-odd',
  title: 'Reverse odd levels of a perfect binary tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Even levels', text: 'Reverse the even levels instead.' },
    { name: 'Other rule', text: 'Change the transformation of each level.' },
    { name: 'Depth-first', text: 'Swap mirrored nodes during a walk.' },
  ],
  patterns: [
    { name: 'Level by level', text: 'Each level is a list that can be reversed.' },
    { name: 'Write back', text: 'The reversed values are written to the same positions.' },
    { name: 'Linear work', text: 'Each node is visited once.' },
  ],
};
