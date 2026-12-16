// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Grundy values on a Fibonacci tree.
import { python } from './algorithm';

export const template = {
  category: 'Game Theory',
  pattern: 'Grundy values on a Fibonacci tree',
  templateName: 'subtree-removal-game-with-fibonacci-tree',
  title: 'Subtree Removal Game with Fibonacci Tree',
  similarProblems: [
    { number: 1908, title: 'Game of Nim', relation: 'general_pattern', pattern: 'XOR of pile values decides the winner' },
    { number: 1510, title: 'Stone Game IV', relation: 'general_pattern', pattern: 'win or lose states from smaller states' },
    { number: 292, title: 'Nim Game', relation: 'general_pattern', pattern: 'a simple winning rule' },
  ],
  code: python,
  commonChanges: [
    { name: 'Other tree', text: 'Compute the value of each subtree with the same XOR rule.' },
    { name: 'Misere rule', text: 'The last move loses, so the base values change.' },
    { name: 'Very large order', text: 'Use the period of the values to avoid building the tree.' },
  ],
  patterns: [
    { name: 'Subtree value', text: 'The value of a node comes from the children values, each increased by one, then XORed.' },
    { name: 'Nonzero wins', text: 'Alice wins when the root value is not zero.' },
    { name: 'Build by order', text: 'Each tree is built from two smaller ones.' },
  ],
};
