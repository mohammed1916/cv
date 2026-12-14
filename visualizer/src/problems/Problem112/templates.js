// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a depth-first walk that subtracts each value from the remaining target and checks the leaves.
import { python } from './algorithm';

const SIMILAR = [
  { number: 113, title: 'Path Sum II', relation: 'variation_of', pattern: 'the same walk, but it records every path that reaches the target' },
  { number: 437, title: 'Path Sum III', relation: 'variation_of', pattern: 'paths may start at any node, so the walk counts prefix sums' },
  { number: 129, title: 'Sum Root to Leaf Numbers', relation: 'similar_to', pattern: 'the same root-to-leaf walk, carrying a value instead of a remaining target' },
];

export const template = {
  category: 'Tree',
  pattern: 'Root-to-leaf depth-first search with a running target',
  templateName: 'tree-dfs-remaining-target',
  title: 'Root-to-leaf path sum',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Collect paths', text: 'Carry the path list down the recursion and copy it when a leaf matches.' },
    { name: 'Any start node', text: 'Keep a count of earlier prefix sums so a path can start below the root.' },
    { name: 'Other combine rule', text: 'Replace the subtraction with the operation the question asks for, and keep the same leaf check.' },
  ],
  patterns: [
    { name: 'Remaining target', text: 'Subtracting each value means a leaf only needs to check whether the remainder is zero.' },
    { name: 'Leaf is the end', text: 'A path ends only at a node with no children, so an inner node that matches is not an answer.' },
    { name: 'Return up the tree', text: 'A match on one branch is enough, so the parent returns true as soon as either child succeeds.' },
  ],
};
