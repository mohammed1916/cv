// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a level-order walk that records null slots: a complete tree has real nodes first and only nulls after the first null.
import { python } from './algorithm';

const SIMILAR = [
  { number: 662, title: 'Maximum Width of Binary Tree', relation: 'similar_to', pattern: 'level-order walk that numbers each slot, so the positions reveal the gaps' },
  { number: 102, title: 'Binary Tree Level Order Traversal', relation: 'similar_to', pattern: 'the same queue-based level walk, with the nulls kept as placeholders' },
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'a level walk that counts levels, the basic shape of a queue-based tree pass' },
];

export const template = {
  category: 'Tree',
  pattern: 'Level order with null slots',
  templateName: 'bfs-first-null',
  title: 'Check completeness of a binary tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Enqueue null children', text: 'Both children are queued even when they are missing, so the queue keeps the level-order slots.' },
    { name: 'First null flag', text: 'Once a null is dequeued, the walk sets a flag; a real node after that flag means the tree is not complete.' },
    { name: 'Single node', text: 'A lone root has no gap, so the walk reports complete.' },
  ],
  patterns: [
    { name: 'Breadth-first order is slot order', text: 'BFS visits the slots of a complete tree in order, so a hole can be detected the first time it appears.' },
    { name: 'One flag, one pass', text: 'A single boolean records whether a gap has been seen, which keeps the check linear.' },
    { name: 'Nulls are data', text: 'Keeping missing children in the queue is what exposes a gap; skipping them would hide it.' },
  ],
};
