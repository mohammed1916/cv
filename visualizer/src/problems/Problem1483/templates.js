// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Binary lifting table.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Binary lifting table',
  templateName: 'problem1483-main',
  title: 'Kth Ancestor of a Tree Node',
  similarProblems: [
    { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'general_pattern', pattern: 'climb ancestors; lifting speeds up repeated jumps' },
    { number: 1650, title: 'Lowest Common Ancestor of a Binary Tree III', relation: 'general_pattern', pattern: 'walk up parent links' },
    { number: 1644, title: 'Lowest Common Ancestor of a Binary Tree II', relation: 'general_pattern', pattern: 'ancestor reasoning over a rooted tree' },
  ],
  code: python,
  commonChanges: [
    { name: 'Level ancestor on a path', text: 'Store the path and index into it when the tree is a single chain.' },
    { name: 'Offline queries', text: 'Answer all queries during one depth-first search with a stack of ancestors, using no table.' },
    { name: 'LCA queries', text: 'Lift the deeper node to equal depth, then lift both together to find the meeting point.' },
  ],
  patterns: [
    { name: 'Powers of two', text: 'up[j][v] is the ancestor 2^j steps above v, built from up[j-1].' },
    { name: 'Read k in binary', text: 'Jump by every set bit of k; the jumps add up to exactly k.' },
    { name: 'Missing ancestor', text: 'Use -1 for no ancestor and stop as soon as a jump lands on it.' },
  ],
};
