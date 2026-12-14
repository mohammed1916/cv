// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-pass tree DP: send the longest branch lengths up, then send the best outside branch down.
import { python } from './algorithm';

const SIMILAR = [
  { number: 543, title: 'Diameter of Binary Tree', relation: 'similar_to', pattern: 'keep the two longest child branches at each node and combine them' },
  { number: 124, title: 'Binary Tree Maximum Path Sum', relation: 'similar_to', pattern: 'a bottom-up pass that keeps the best branch per node and records the best combined path' },
  { number: 834, title: 'Sum of Distances in Tree', relation: 'variation_of', pattern: 'a second top-down pass that reuses the answers computed on the way up' },
];

export const template = {
  category: 'Tree DP',
  pattern: 'Rerooting with top-k branch lengths',
  templateName: 'tree-rerooting-top-three',
  title: 'Longest branches on a growing tree',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Number of kept branches', text: 'Keep k slots instead of three when a score needs more branch lengths per vertex.' },
    { name: 'Incremental update', text: 'Only vertices on the path from the new leaf to the root change, so the recomputation can stop early.' },
    { name: 'Score rule', text: 'Change the final max over slots to match the game rule; the two passes stay the same.' },
  ],
  patterns: [
    { name: 'Two directions', text: 'One pass moves information from children to parents, and a second pass moves it from parents back to children.' },
    { name: 'Keep only what can matter', text: 'A vertex stores just its top few branch lengths, because any shorter branch can never be the answer.' },
    { name: 'Exclude the child itself', text: 'When a parent offers a branch to a child, it must skip the branch that came from that child, or the path would double back.' },
  ],
};
