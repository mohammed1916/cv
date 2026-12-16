// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Parity bitmask down a path.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Parity bitmask down a path',
  templateName: 'pseudo-palindromic-paths-in-a-binary-tree',
  title: 'Pseudo-Palindromic Paths in a Binary Tree',
  similarProblems: [
    { number: 266, title: 'Palindrome Permutation', relation: 'general_pattern', pattern: 'a rearrangement is a palindrome when at most one character has odd count' },
    { number: 1022, title: 'Sum of Root To Leaf Binary Numbers', relation: 'similar_to', pattern: 'carry a running state from the root to each leaf' },
    { number: 129, title: 'Sum Root to Leaf Numbers', relation: 'similar_to', pattern: 'depth-first walk that updates a path value' },
  ],
  code: python,
  commonChanges: [
    { name: 'More symbols', text: 'If digits can be larger than nine, widen the mask or use a counter table of parities.' },
    { name: 'Any path, not root to leaf', text: 'Collect masks in a map and pair paths that meet at a node instead of finishing at leaves.' },
    { name: 'Exact palindrome order', text: 'If the path itself must read as a palindrome, compare it from both ends, not only by parity.' },
  ],
  patterns: [
    { name: 'Toggle on entry', text: 'XOR the digit bit into the mask when entering a node; the mask then holds the odd-count digits.' },
    { name: 'Leaf test', text: 'At a leaf, mask & (mask - 1) == 0 means at most one bit is set, so the path counts.' },
    { name: 'Nothing to undo', text: 'The mask is passed by value, so returning from a child needs no cleanup.' },
  ],
};
