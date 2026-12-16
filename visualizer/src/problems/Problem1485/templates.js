// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Memoised deep copy.
import { python } from './algorithm';

export const template = {
  category: 'Tree',
  pattern: 'Memoised deep copy',
  templateName: 'clone-binary-tree-with-random-pointer',
  title: 'Clone Binary Tree With Random Pointer',
  similarProblems: [
    { number: 138, title: 'Copy List with Random Pointer', relation: 'variation_of', pattern: 'copy nodes and fix extra pointers with a map from old to new' },
    { number: 133, title: 'Clone Graph', relation: 'similar_to', pattern: 'one copy per original node, reused through a map' },
    { number: 1490, title: 'Clone N-ary Tree', relation: 'similar_to', pattern: 'recursive deep copy of a tree' },
  ],
  code: python,
  commonChanges: [
    { name: 'Two-pass copy', text: 'First create all copies, then wire the left, right and random pointers in a second walk.' },
    { name: 'Interleaved copies', text: 'For lists, place each copy beside its original to avoid a hash map.' },
    { name: 'Iterative walk', text: 'Use an explicit stack or queue if the tree is deep enough to risk recursion limits.' },
  ],
  patterns: [
    { name: 'Old-to-new map', text: 'Look up a node before creating it so shared targets are copied exactly once.' },
    { name: 'Random may point anywhere', text: 'A random pointer can aim at any node, so copy it through the map, never by building a fresh node.' },
    { name: 'Null stays null', text: 'Return null for a missing node and do not store it in the map.' },
  ],
};
