// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Level-order scan.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Level-order scan',
  templateName: 'approach-level-order-search',
  title: 'Find Nearest Right Node in Binary Tree',
  similarProblems: [
    { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'breadth-first search by level' },
    { number: 116, title: 'Populating Next Right Pointers in Each Node', relation: 'similar_to', pattern: 'link each node to the next node on the same level' },
    { number: 199, title: 'Binary Tree Right Side View', relation: 'general_pattern', pattern: 'pick one node from each level' },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: 'Nearest left', text: 'Return the node just before u in the level instead.' },
    { name: 'Count then pick', text: 'Use the level size to know where the level ends.' },
    { name: 'Depth-first alternative', text: 'Track depth during a depth-first search and remember the first node after u at the same depth.' },
  ],
  patterns: [
    { name: 'Process a whole level', text: 'Read the queue size at the start of each level so levels do not mix.' },
    { name: 'Next in order', text: 'When the node equals u, the next node popped is the answer unless it is the last.' },
    { name: 'Last in level', text: 'If u is last in its level, return null.' },
  ],
};
